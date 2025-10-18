
import React, { useState, useMemo } from 'react';
import UserList from '../components/UserList';
import ChatWindow from '../components/ChatWindow';
import { User } from '../types';
import { useAuth } from '../contexts/AuthContext';

const ChatPage: React.FC = () => {
    const [selectedChat, setSelectedChat] = useState<User | { id: 'global' }>({ id: 'global' });
    const { currentUser } = useAuth();

    const chatId = useMemo(() => {
        if (!currentUser) return 'global';
        if (selectedChat.id === 'global') return 'global';

        const userIds = [currentUser.id, selectedChat.id].sort();
        return userIds.join('_');
    }, [currentUser, selectedChat]);
    
    const chatPartner = selectedChat.id === 'global' ? 
        { id: 'global', email: 'Global Chat', avatar: 'https://i.imgur.com/kIe2u6Y.png' } : 
        selectedChat as User;

    return (
        <div className="h-screen w-screen flex bg-gray-900 overflow-hidden">
            <UserList onSelectChat={setSelectedChat} selectedChatId={selectedChat.id} />
            <ChatWindow key={chatId} chatId={chatId} chatPartner={chatPartner} />
        </div>
    );
};

export default ChatPage;
