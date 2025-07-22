import React, { useEffect, useState } from 'react';
import ChatSidebar from '../components/ChatSidebar';
import ChatWindow from '../components/ChatWindow';
import ChatInput from '../components/chatInput';
import { useChat } from '../context/ChatContext';
import { connectSocket, sendMessage as sendSocketMessage } from '../utils/socketClient';
import axios from 'axios';
import { parseJwt } from '../utils/jwtUtils';
import { onMessageReceive } from '../utils/messageHandlers';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

import '../styles/chat.css';

const ChatPage = () => {
  const navigate = useNavigate();
  const { selectedUser, setSelectedUser, setTypingUserId, setSeenMessages } = useChat();
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const token = localStorage.getItem('token');
  const currentUserId = token ? parseJwt(token).sub : null;

  // ✅ Connect WebSocket and listen for messages
  useEffect(() => {
    if (!token) return;
    refreshUsers();

    connectSocket((msg) => {
      console.log('📨 Received:', msg);
      onMessageReceive(msg, currentUserId, selectedUser, setMessages, setSeenMessages);
    });
  }, [token, selectedUser, currentUserId, setSeenMessages]);

  // ✅ Load chat history when user selected
  useEffect(() => {
    if (!selectedUser || !token) return;

    setMessages([]);

    axios.get(`http://localhost:8080/api/chat/history`, {
      headers: { Authorization: `Bearer ${token}` },
      params: {
        sender: currentUserId,
        receiver: selectedUser.id,
      }
    })
      .then((res) => {
        setMessages(res.data || []);
      })
      .catch((err) => {
        console.error('❌ Failed to load chat history:', err);
      });
  }, [selectedUser, token, currentUserId]);

  const handleSend = (content) => {
    if (!selectedUser || !currentUserId) return;

    const newMsg = {
      id: Date.now().toString(),
      content,
      sender: currentUserId,
      receiver: selectedUser.id,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, newMsg]);
    sendSocketMessage(newMsg);
  };

  const handleDelete = (id) => {
    setMessages((prev) => prev.filter((msg) => msg.id !== id));
  };

  const handleImage = (imgData) => {
    handleSend(imgData);
  };

  const sendChatRequest = async (userId) => {
    try {
      await axios.post('http://localhost:8080/api/chat/request', { userId }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Request sent!');
      refreshUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to send request');
    }
  };

  const handleAccept = async (userId) => {
    try {
      await axios.post('http://localhost:8080/api/chat/accept', { userId }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Request accepted!');
      refreshUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to accept');
    }
  };

  const handleReject = async (userId) => {
    try {
      await axios.post('http://localhost:8080/api/chat/reject', { userId }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert('Request rejected.');
      refreshUsers();
    } catch (err) {
      console.error(err);
      alert('Failed to reject');
    }
  };

  const sendChatMessage = async (messageData) => {
    try {
      await axios.post('http://localhost:8080/api/chat/send', messageData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("✅ Message sent via API");
      setMessages((prev) => [...prev, messageData]);
    } catch (err) {
      console.error("❌ Failed to send message", err);
    }
  };

  const refreshUsers = () => {
    axios.get('http://localhost:8080/api/matches', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        setUsers(res.data || []);
      })
      .catch((err) => {
        console.error('Error refreshing matched users:', err);
      });
  };

  return (
    <div className="chat-container chat-page-bg">
      <div className="chat-sidebar transparent-bg">
        <button className="back-arrow-btn sky-blue" onClick={() => navigate('/dashboard')}>
          <FaArrowLeft />
        </button>

        <h3>Matched Users</h3>

        {users.map((user) => {
          const status = user.chatStatus;

          return (
            <div
              key={user.id}
              className={`sidebar-user ${selectedUser?.id === user.id ? 'active' : ''}`}
            >
              <img src={user.profilePicUrl} alt={user.name} className="sidebar-avatar" />
              <div className="sidebar-info">
                <span
                  onClick={() => status === 'accepted' && setSelectedUser(user)}
                  style={{
                    cursor: status === 'accepted' ? 'pointer' : 'not-allowed',
                    color: status === 'accepted' ? 'black' : 'gray'
                  }}
                >
                  {user.name}
                </span>

                {status === 'none' && (
                  <button className="request-button" onClick={() => sendChatRequest(user.id)}>
                    Send Request
                  </button>
                )}

                {status === 'sent' && (
                  <button className="request-button disabled" disabled>
                    Pending...
                  </button>
                )}

                {status === 'received' && (
                  <div style={{ display: 'flex', gap: '5px', marginTop: '5px' }}>
                    <button className="accept-button" onClick={() => handleAccept(user.id)}>
                      Accept
                    </button>
                    <button className="reject-button" onClick={() => handleReject(user.id)}>
                      Reject
                    </button>
                  </div>
                )}

                {status === 'rejected' && (
                  <div className="status-text">Rejected</div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className="chat-main transparent-bg">
        {selectedUser ? (
          <>
            <ChatWindow messages={messages} onDelete={handleDelete} />
            <ChatInput onSend={handleSend} onImage={handleImage} />
          </>
        ) : (
          <div className="empty-chat">Select a user to start chatting</div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
