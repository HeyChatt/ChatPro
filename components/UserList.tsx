
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { getUsers } from '../utils/userDb';

interface UserListProps {
    onSelectChat: (user: User | { id: 'global' }) => void;
    selectedChatId: string;
}

const UserList: React.FC<UserListProps> = ({ onSelectChat, selectedChatId }) => {
    const [users, setUsers] = useState<User[]>([]);
    const { currentUser, logout } = useAuth();

    useEffect(() => {
        const allUsers = getUsers();
        setUsers(allUsers.filter(u => u.id !== currentUser?.id));
    }, [currentUser]);

    const globalChat = { id: 'global', email: 'Global Chat', avatar: 'https://i.imgur.com/kIe2u6Y.png' };

    return (
        <div className="w-1/4 bg-gray-800 flex flex-col border-r border-gray-700">
            <div className="p-4 border-b border-gray-700 flex items-center justify-between">
                <div className="flex items-center">
                    <img src={currentUser?.avatar} alt={currentUser?.email} className="w-10 h-10 rounded-full mr-3" />
                    <span className="font-semibold text-white">{currentUser?.email.split('@')[0]}</span>
                </div>
                <button onClick={logout} className="p-2 rounded-full hover:bg-gray-700 transition-colors" title="Logout">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
            </div>
            <div className="flex-1 overflow-y-auto">
                <h2 className="p-4 text-xs font-bold text-gray-400 uppercase">Chats</h2>
                <ul>
                    {[globalChat, ...users].map(user => (
                        <li key={user.id} 
                            onClick={() => onSelectChat(user as User)}
                            className={`flex items-center p-3 cursor-pointer transition-colors ${selectedChatId === user.id ? 'bg-indigo-600' : 'hover:bg-gray-700'}`}
                        >
                            <img src={user.avatar} alt={user.email} className="w-10 h-10 rounded-full mr-3" />
                            <span className="font-medium text-white">{user.email.split('@')[0]}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default UserList;
