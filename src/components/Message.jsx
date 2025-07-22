import React from 'react';
import { motion } from 'framer-motion';
import { useChat } from '../context/ChatContext';

const Message = ({ message, isSender, onDelete }) => {
  const { seenMessages } = useChat();

  const formattedTime = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  const isSeen = seenMessages.includes(message.id);

  const renderContent = () => {
    if (typeof message.content === 'string') {
      if (message.content.startsWith('data:image')) {
        return <img src={message.content} alt="shared-img" className="message-image" />;
      } else {
        return <p>{message.content}</p>;
      }
    } else {
      return <p>{JSON.stringify(message.content)}</p>; // fallback
    }
  };

  return (
    <motion.div
      className={`message-wrapper ${isSender ? 'sent' : 'received'}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className={`message-bubble ${isSender ? 'sent-bubble' : 'received-bubble'}`}>
        {renderContent()}
        <div className="message-meta">
          <span className="message-time">{formattedTime}</span>
          {isSender && <span className="message-status">{isSeen ? '✓✓' : '✓'}</span>}
          {isSender && (
            <button onClick={() => onDelete(message.id)} className="message-delete">🗑</button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Message;
