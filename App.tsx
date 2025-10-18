
import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import ChatPage from './pages/ChatPage';
import AuthPage from './pages/AuthPage';

const AppContent: React.FC = () => {
    const { currentUser } = useAuth();

    return (
        <div className="h-screen w-screen bg-gray-900 text-gray-100 flex items-center justify-center font-sans">
            {currentUser ? <ChatPage /> : <AuthPage />}
        </div>
    );
};

const App: React.FC = () => {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
};

export default App;
