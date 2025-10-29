
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatModel } from '../types';

let ai: GoogleGenAI;

const getAi = () => {
  if (!ai) {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
  return ai;
}

export const getGeminiChatResponse = async (
    model: ChatModel, 
    message: string, 
    history: { role: 'user' | 'model', parts: { text: string }[] }[],
    userLocation?: { latitude: number, longitude: number }
  ): Promise<GenerateContentResponse> => {
  
  const aiInstance = getAi();

  switch(model) {
    case ChatModel.SEARCH:
      return aiInstance.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: message,
        config: {
          tools: [{googleSearch: {}}],
        },
      });

    case ChatModel.MAPS:
      if (!userLocation) throw new Error("Location is required for Maps Grounding.");
      return aiInstance.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: message,
        config: {
          tools: [{googleMaps: {}}],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: userLocation.latitude,
                longitude: userLocation.longitude,
              }
            }
          }
        },
      });

    case ChatModel.PRO:
      return aiInstance.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: message,
        config: {
            thinkingConfig: { thinkingBudget: 32768 }
        }
      });

    default: // FLASH and LITE
      const chat = aiInstance.chats.create({
        model: model,
        history: history
      });
      return chat.sendMessage({ message });
  }
};

// Functions for Live API are better managed inside the LiveAgent component due to their stateful, callback-heavy nature.
