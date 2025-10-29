
import React, { useState, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveSession, LiveServerMessage, Modality, Blob } from '@google/genai';

// Base64 encoding/decoding functions
function encode(bytes: Uint8Array): string {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function decode(base64: string): Uint8Array {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

async function decodeAudioData(
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}


const MicIcon = ({ isListening }: { isListening: boolean }) => (
    <div className="relative w-8 h-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-14 0m7 10v4m0 0H9m4 0h2M12 3a1 1 0 011 1v8a1 1 0 01-2 0V4a1 1 0 011-1z" />
        </svg>
        {isListening && <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75"></div>}
    </div>
);

type AgentState = 'idle' | 'connecting' | 'listening' | 'speaking' | 'error';

const LiveAgent = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [agentState, setAgentState] = useState<AgentState>('idle');
    const [error, setError] = useState<string | null>(null);

    const sessionRef = useRef<LiveSession | null>(null);
    const sessionPromiseRef = useRef<Promise<LiveSession> | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const mediaStreamRef = useRef<MediaStream | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    
    let nextStartTime = 0;
    const sources = new Set<AudioBufferSourceNode>();

    const startConversation = useCallback(async () => {
        setAgentState('connecting');
        setError(null);
        
        try {
            if (!process.env.API_KEY) throw new Error("API Key is not configured.");
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            
            mediaStreamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
            
            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            
            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } } },
                    systemInstruction: 'You are a friendly and helpful trading consultant for Arad Branding. Keep your answers concise and professional.',
                },
                callbacks: {
                    onopen: () => {
                        setAgentState('listening');
                        const source = inputAudioContextRef.current!.createMediaStreamSource(mediaStreamRef.current!);
                        scriptProcessorRef.current = inputAudioContextRef.current!.createScriptProcessor(4096, 1, 1);
                        scriptProcessorRef.current.onaudioprocess = (event) => {
                            const inputData = event.inputBuffer.getChannelData(0);
                            const l = inputData.length;
                            const int16 = new Int16Array(l);
                            for (let i = 0; i < l; i++) {
                                int16[i] = inputData[i] * 32768;
                            }
                            const pcmBlob: Blob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
                            
                            sessionPromiseRef.current?.then(session => session.sendRealtimeInput({ media: pcmBlob }));
                        };
                        source.connect(scriptProcessorRef.current);
                        scriptProcessorRef.current.connect(inputAudioContextRef.current!.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                        if (base64Audio) {
                            setAgentState('speaking');
                            nextStartTime = Math.max(nextStartTime, outputAudioContextRef.current!.currentTime);
                            const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current!, 24000, 1);
                            const source = outputAudioContextRef.current!.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputAudioContextRef.current!.destination);
                            source.addEventListener('ended', () => {
                                sources.delete(source);
                                if (sources.size === 0) setAgentState('listening');
                            });
                            source.start(nextStartTime);
                            nextStartTime += audioBuffer.duration;
                            sources.add(source);
                        }
                        if (message.serverContent?.interrupted) {
                            for (const source of sources.values()) source.stop();
                            sources.clear();
                            nextStartTime = 0;
                            setAgentState('listening');
                        }
                    },
                    onerror: (e) => {
                        console.error('Live session error:', e);
                        setError('A connection error occurred.');
                        setAgentState('error');
                        closeSession();
                    },
                    onclose: () => {
                         closeSession(false);
                    },
                }
            });

            sessionRef.current = await sessionPromiseRef.current;

        } catch (err) {
            console.error("Failed to start conversation:", err);
            setError(err instanceof Error ? err.message : "An unknown error occurred.");
            setAgentState('error');
            closeSession();
        }
    }, []);

    const closeSession = useCallback((shouldSendClose = true) => {
        if(shouldSendClose) sessionRef.current?.close();
        
        scriptProcessorRef.current?.disconnect();
        scriptProcessorRef.current = null;
        
        mediaStreamRef.current?.getTracks().forEach(track => track.stop());
        mediaStreamRef.current = null;
        
        inputAudioContextRef.current?.close();
        inputAudioContextRef.current = null;
        
        outputAudioContextRef.current?.close();
        outputAudioContextRef.current = null;
        
        sessionRef.current = null;
        sessionPromiseRef.current = null;
        setAgentState('idle');
        setIsOpen(false);
    }, []);

    const handleToggle = () => {
        if (isOpen) {
            closeSession();
        } else {
            setIsOpen(true);
            startConversation();
        }
    };

    const getStateText = () => {
        switch (agentState) {
            case 'connecting': return 'Connecting...';
            case 'listening': return 'Listening...';
            case 'speaking': return 'Speaking...';
            case 'error': return `Error: ${error}`;
            default: return 'Talk to our AI Agent';
        }
    }

    return (
        <button
            onClick={handleToggle}
            className="fixed bottom-6 left-6 bg-gold text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-50 transform hover:scale-110 transition-all duration-300"
            title={getStateText()}
        >
            <MicIcon isListening={agentState === 'listening' || agentState === 'speaking'} />
        </button>
    );
};

export default LiveAgent;
