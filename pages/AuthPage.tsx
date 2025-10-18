
import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';

const AuthPage: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);

    const toggleForm = () => setIsLogin(!isLogin);

    return (
        <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-2xl shadow-lg">
            <div>
                <h2 className="text-3xl font-extrabold text-center text-white">
                    {isLogin ? 'Welcome Back!' : 'Create an Account'}
                </h2>
                <p className="mt-2 text-center text-sm text-gray-400">
                    {isLogin ? "Sign in to continue to ChatSphere" : "Join the conversation"}
                </p>
            </div>
            <AuthForm isLogin={isLogin} />
            <div className="text-sm text-center">
                <button onClick={toggleForm} className="font-medium text-indigo-400 hover:text-indigo-300">
                    {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
                </button>
            </div>
        </div>
    );
};

export default AuthPage;
