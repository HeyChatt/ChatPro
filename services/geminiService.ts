
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types';

if (!process.env.API_KEY) {
  console.warn("API_KEY environment variable not set. Gemini features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const model = 'gemini-2.5-flash';

export const getBotResponse = async (userMessage: string, history: Message[]): Promise<string> => {
    try {
        const chat = ai.chats.create({
            model: model,
            history: history.map(msg => ({
                role: msg.senderId === 'gemini-bot' ? 'model' : 'user',
                parts: [{ text: msg.text }],
            })),
            config: {
                systemInstruction: 'You are a helpful and creative AI assistant named Gemini. Keep your responses concise and friendly.',
            },
        });

        const result = await chat.sendMessage({ message: userMessage });
        return result.text;
    } catch (error) {
        console.error("Error fetching Gemini response:", error);
        return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
    }
};
