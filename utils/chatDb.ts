
import { Message } from '../types';

const CHATS_KEY_PREFIX = 'chat_messages_';

export const getMessages = (chatId: string): Message[] => {
    const messages = localStorage.getItem(`${CHATS_KEY_PREFIX}${chatId}`);
    return messages ? JSON.parse(messages) : [];
};

export const addMessage = (chatId: string, message: Message) => {
    const messages = getMessages(chatId);
    messages.push(message);
    localStorage.setItem(`${CHATS_KEY_PREFIX}${chatId}`, JSON.stringify(messages));
};
