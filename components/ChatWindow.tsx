
import React, { useState, useEffect, useRef } from 'react';
import { Message, User } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { getMessages, addMessage } from '../utils/chatDb';
import MessageBubble from './MessageBubble';
import { getBotResponse } from '../services/geminiService';

interface ChatWindowProps {
    chatId: string;
    chatPartner: User | { id: 'global'; email: string; avatar: string; };
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chatId, chatPartner }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isBotTyping, setIsBotTyping] = useState(false);
    const { currentUser } = useAuth();
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setMessages(getMessages(chatId));
    }, [chatId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isBotTyping]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim() || !currentUser) return;

        const userMessage: Message = {
            id: `msg-${Date.now()}`,
            text: newMessage,
            senderId: currentUser.id,
            timestamp: Date.now(),
        };

        addMessage(chatId, userMessage);
        setMessages(prev => [...prev, userMessage]);
        setNewMessage('');

        if (chatPartner.id === 'gemini-bot') {
            setIsBotTyping(true);
            const botResponseText = await getBotResponse(userMessage.text, getMessages(chatId));
            const botMessage: Message = {
                id: `msg-${Date.now() + 1}`,
                text: botResponseText,
                senderId: 'gemini-bot',
                timestamp: Date.now(),
            };
            addMessage(chatId, botMessage);
            setMessages(prev => [...prev, botMessage]);
            setIsBotTyping(false);
        }
    };

    return (
        <div className="w-3/4 flex flex-col bg-gray-900">
            <div className="p-4 border-b border-gray-700 flex items-center shadow-md">
                <img src={chatPartner.avatar} alt={chatPartner.email} className="w-10 h-10 rounded-full mr-4" />
                <h2 className="text-xl font-bold text-white">{chatPartner.email.split('@')[0]}</h2>
            </div>
            <div className="flex-1 p-6 overflow-y-auto">
                <div className="space-y-4">
                    {messages.map(msg => (
                        <MessageBubble key={msg.id} message={msg} isOwnMessage={msg.senderId === currentUser?.id} />
                    ))}
                    {isBotTyping && (
                         <div className="flex items-start">
                            <img src={chatPartner.avatar} alt="Bot Avatar" className="w-8 h-8 rounded-full mr-3" />
                            <div className="bg-gray-700 p-3 rounded-lg max-w-lg">
                                <div className="flex items-center space-x-1">
                                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse"></div>
                                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                    <div className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>
            </div>
            <div className="p-4 border-t border-gray-700 bg-gray-800">
                <form onSubmit={handleSendMessage} className="flex items-center">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 p-3 bg-gray-700 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white placeholder-gray-400"
                    />
                    <button type="submit" className="ml-4 p-3 bg-indigo-600 rounded-full text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50" disabled={!newMessage.trim()}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;
