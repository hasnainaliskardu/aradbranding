import React, { useState, useRef, useEffect } from 'react';
import { getGeminiChatResponse } from '../services/geminiService';
import { Message, ChatModel } from '../types';
import Markdown from 'react-markdown';


const ChatIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);
const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        { id: '1', text: 'Hello! How can I assist you with your trading needs today?', sender: 'bot' }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [model, setModel] = useState<ChatModel>(ChatModel.LITE);
    const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);
    
    useEffect(() => {
        if (isOpen && model === ChatModel.MAPS && !userLocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    setUserLocation({
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude
                    });
                }
            );
        }
    }, [isOpen, model, userLocation]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: Message = { id: Date.now().toString(), text: input, sender: 'user' };
        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            // FIX: Explicitly type `role` to prevent TypeScript from widening it to `string`.
            // The `getGeminiChatResponse` function expects `role` to be `'user' | 'model'`.
            const history = messages.map(m => {
                const role: 'user' | 'model' = m.sender === 'user' ? 'user' : 'model';
                return { role, parts: [{ text: m.text }] };
            });
            
            const response = await getGeminiChatResponse(model, input, history, userLocation || undefined);
            const botText = response.text;
            let sources: {uri: string, title: string}[] = [];

            if (model === ChatModel.SEARCH) {
                sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
                    ?.map((chunk: any) => chunk.web ? { uri: chunk.web.uri, title: chunk.web.title } : null)
                    .filter(Boolean) || [];
            } else if (model === ChatModel.MAPS) {
                sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
                    ?.map((chunk: any) => chunk.maps ? { uri: chunk.maps.uri, title: chunk.maps.title } : null)
                    .filter(Boolean) || [];
            }

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                text: botText,
                sender: 'bot',
                sources: sources.length > 0 ? sources : undefined
            };
            setMessages(prev => [...prev, botMessage]);

        } catch (error) {
            console.error("Error fetching response:", error);
            const errorMessage: Message = { id: (Date.now() + 1).toString(), text: 'Sorry, I encountered an error. Please try again.', sender: 'bot' };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 bg-royal-blue text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center z-50 transform hover:scale-110 transition-transform"
            >
                {isOpen ? <CloseIcon /> : <ChatIcon />}
            </button>
            {isOpen && (
                <div className="fixed bottom-24 right-6 w-full max-w-sm h-[70vh] max-h-[600px] bg-white dark:bg-dark-bg rounded-lg shadow-2xl flex flex-col z-50 animate-fade-in-up">
                    <header className="p-4 bg-royal-blue text-white rounded-t-lg flex justify-between items-center">
                        <h3 className="font-bold">Arad AI Assistant</h3>
                        <select
                            value={model}
                            onChange={e => setModel(e.target.value as ChatModel)}
                            className="bg-royal-blue/80 text-white text-sm border-white/50 border rounded-md p-1 focus:outline-none focus:ring-2 focus:ring-gold"
                        >
                            <option value={ChatModel.LITE}>Quick</option>
                            <option value={ChatModel.FLASH}>Standard</option>
                            <option value={ChatModel.PRO}>Deep Analysis</option>
                            <option value={ChatModel.SEARCH}>Latest News</option>
                            <option value={ChatModel.MAPS}>Local Info</option>
                        </select>
                    </header>
                    <div className="flex-1 p-4 overflow-y-auto">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4`}>
                                <div className={`max-w-xs lg:max-w-sm px-4 py-2 rounded-lg ${msg.sender === 'user' ? 'bg-gold text-royal-blue' : 'bg-gray-200 dark:bg-gray-700'}`}>
                                    <div className="prose prose-sm dark:prose-invert max-w-none">
                                        <Markdown>{msg.text}</Markdown>
                                    </div>
                                    {msg.sources && msg.sources.length > 0 && (
                                        <div className="mt-2 border-t border-gray-300 dark:border-gray-600 pt-2">
                                            <p className="text-xs font-bold mb-1">Sources:</p>
                                            <ul className="list-disc list-inside space-y-1">
                                                {msg.sources.map((source, index) => (
                                                    <li key={index} className="text-xs">
                                                        <a href={source.uri} target="_blank" rel="noopener noreferrer" className="text-royal-blue dark:text-blue-400 hover:underline break-all">
                                                            {source.title || source.uri}
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start mb-4">
                                <div className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700">
                                    <div className="flex items-center space-x-2">
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-75"></div>
                                        <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce delay-150"></div>
                                    </div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                    <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-200 dark:border-gray-700 flex">
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Type your message..."
                            className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 border-transparent rounded-l-md focus:outline-none focus:ring-2 focus:ring-gold"
                        />
                        <button type="submit" className="bg-gold text-royal-blue font-bold px-4 py-2 rounded-r-md hover:bg-opacity-90 transition-colors">Send</button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Chatbot;