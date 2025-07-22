import React, { createContext, useContext, useState } from 'react';

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [typingUserId, setTypingUserId] = useState(null);
  const [seenMessages, setSeenMessages] = useState([]);

  return (
    <ChatContext.Provider
      value={{ selectedUser, setSelectedUser, typingUserId, setTypingUserId, seenMessages, setSeenMessages }}
    >
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
