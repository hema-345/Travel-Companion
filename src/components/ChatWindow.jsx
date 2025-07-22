import React, { useEffect, useRef } from 'react';
import { useChat } from '../context/ChatContext';
import Message from './Message';

const ChatWindow = ({ messages, onDelete }) => {
  const { selectedUser, typingUserId } = useChat();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <img src={selectedUser.avatar} className="chat-header-avatar" alt="" />
        <div className="chat-header-info">
          <h4>{selectedUser.username}</h4>
          <span>{typingUserId === selectedUser.id ? 'Typing...' : 'Online'}</span>
        </div>
      </div>

      <div className="chat-body">
        {messages.map((msg) => (
          <Message
            key={msg.id}
            message={msg}
            isSender={msg.sender === 'me'}
            onDelete={onDelete}
          />
        ))}

        {typingUserId === selectedUser.id && (
          <div className="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatWindow;