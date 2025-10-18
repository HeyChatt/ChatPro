
import React, { useState, useEffect } from 'react';
import { Message, User } from '../types';
import { getUsers } from '../utils/userDb';

interface MessageBubbleProps {
    message: Message;
    isOwnMessage: boolean;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message, isOwnMessage }) => {
    const [sender, setSender] = useState<User | null>(null);

    useEffect(() => {
        const users = getUsers();
        const foundSender = users.find(u => u.id === message.senderId);
        setSender(foundSender || null);
    }, [message.senderId]);

    const alignment = isOwnMessage ? 'justify-end' : 'justify-start';
    const bubbleColor = isOwnMessage ? 'bg-indigo-600' : 'bg-gray-700';
    const bubbleClasses = `p-3 rounded-lg max-w-lg ${bubbleColor}`;
    const containerClasses = `flex items-start ${alignment} ${isOwnMessage ? 'ml-auto' : 'mr-auto'}`;

    return (
        <div className={containerClasses}>
            {!isOwnMessage && sender && (
                <img src={sender.avatar} alt={sender.email} className="w-8 h-8 rounded-full mr-3" />
            )}
            <div>
                 {!isOwnMessage && sender && (
                    <p className="text-xs text-gray-400 mb-1">{sender.email.split('@')[0]}</p>
                 )}
                <div className={bubbleClasses}>
                    <p className="text-white break-words">{message.text}</p>
                </div>
            </div>
        </div>
    );
};

export default MessageBubble;
