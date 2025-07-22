import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { useChat } from '../context/ChatContext';

let socket;

const useSocket = ({ onMessage, onTyping, onSeen }) => {
  const { selectedUser } = useChat();

  useEffect(() => {
    socket = io('http://localhost:8080'); // Replace with your backend server URL

    socket.on('receive-message', (msg) => {
      onMessage(msg);
    });

    socket.on('typing', (userId) => {
      onTyping(userId);
      setTimeout(() => onTyping(null), 2000);
    });

    socket.on('seen', (msgId) => {
      onSeen(msgId);
    });

    return () => {
      socket.disconnect();
    };
  }, [selectedUser]);

  const sendMessage = (message) => {
    socket.emit('send-message', message);
  };

  const sendTyping = (userId) => {
    socket.emit('typing', userId);
  };

  const sendSeen = (msgId) => {
    socket.emit('seen', msgId);
  };

  return { sendMessage, sendTyping, sendSeen };
};

export default useSocket;
