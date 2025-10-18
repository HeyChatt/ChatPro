
import { User } from '../types';

const USERS_KEY = 'chat_users';

const GEMINI_BOT_USER: User = {
    id: 'gemini-bot',
    email: 'Gemini Bot',
    avatar: 'https://i.imgur.com/2c20fsp.png',
};

const getInitialUsers = (): User[] => [
    GEMINI_BOT_USER,
    { id: 'user-1', email: 'alice@example.com', avatar: `https://i.pravatar.cc/150?u=user-1` },
    { id: 'user-2', email: 'bob@example.com', avatar: `https://i.pravatar.cc/150?u=user-2` },
];

export const seedInitialUsers = () => {
    if (!localStorage.getItem(USERS_KEY)) {
        localStorage.setItem(USERS_KEY, JSON.stringify(getInitialUsers()));
    }
};

export const getUsers = (): User[] => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
};

export const addUser = (user: User) => {
    const users = getUsers();
    users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};
