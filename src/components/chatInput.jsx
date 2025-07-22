import React, { useState } from 'react';
import { FaPaperPlane, FaImage } from 'react-icons/fa';
import '../styles/chat.css'; // Adjust if needed
import EmojiPicker from 'emoji-picker-react';

const ChatInput = ({ onSend }) => {
  const [message, setMessage] = useState('');
  const [image, setImage] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);

  const handleSend = () => {
    if (!message.trim() && !image) return;

    const contentToSend = image || message;

    const newMessage = {
      content: contentToSend,
      sender: 'me',
      timestamp: new Date().toISOString(),
      id: Date.now(),
    };

    console.log("Sending message:", newMessage);
    onSend(contentToSend); // send only content
    setMessage('');
    setImage(null);
    setShowEmoji(false);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
        setMessage('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEmojiSelect = (emojiData) => {
    setMessage((prev) => prev + emojiData.emoji);
  };

  return (
    <div className="chat-input">
      <input
        type="text"
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
      />

      <button className="chat-input-icon" onClick={() => setShowEmoji(!showEmoji)}>😊</button>

      {showEmoji && (
        <div style={{ position: 'absolute', bottom: '60px', right: '10px', zIndex: 1000 }}>
          <EmojiPicker onEmojiClick={handleEmojiSelect} />
        </div>
      )}

      <label className="chat-input-icon">
        <FaImage />
        <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
      </label>

      <button onClick={handleSend} className="chat-input-icon">
        <FaPaperPlane />
      </button>
    </div>
  );
};

export default ChatInput;
