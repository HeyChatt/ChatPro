
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User } from '../types';
import { seedInitialUsers, getUsers, addUser } from '../utils/userDb';

interface AuthContextType {
    currentUser: User | null;
    login: (email: string, password?: string) => Promise<User | null>;
    signup: (email: string, password?: string) => Promise<User | null>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    useEffect(() => {
        seedInitialUsers();
        const storedUser = sessionStorage.getItem('currentUser');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }
    }, []);

    const login = async (email: string, password?: string): Promise<User | null> => {
        const users = getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        // In a real app, you would verify the password hash
        if (user) {
            setCurrentUser(user);
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            return user;
        }
        return null;
    };

    const signup = async (email: string, password?: string): Promise<User | null> => {
        const users = getUsers();
        if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            return null; // User already exists
        }
        const newUser: User = {
            id: `user-${Date.now()}`,
            email,
            password, // Password would be hashed in a real app
            avatar: `https://i.pravatar.cc/150?u=${Date.now()}`
        };
        addUser(newUser);
        setCurrentUser(newUser);
        sessionStorage.setItem('currentUser', JSON.stringify(newUser));
        return newUser;
    };

    const logout = () => {
        setCurrentUser(null);
        sessionStorage.removeItem('currentUser');
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
