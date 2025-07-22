// ChatHeader.jsx - Gradient header with animation
import React from "react";
import { motion } from "framer-motion";
import { useChat } from "../context/ChatContext";
import "../styles/chat.css";

const ChatHeader = () => {
  const { selectedUser } = useChat();

  if (!selectedUser) return null;

  return (
    <motion.div
      className="chat-header animated-header"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <img
        src={selectedUser.profilePic}
        alt={selectedUser.name}
        className="avatar avatar-header"
      />
      <h5 className="header-name">{selectedUser.name}</h5>
    </motion.div>
  );
};

export default ChatHeader;