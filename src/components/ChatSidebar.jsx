import React from 'react';
import { useChat } from '../context/ChatContext';
import '../styles/chat.css';

const ChatSidebar = ({ users, onSelect }) => {
  const { selectedUser, setSelectedUser } = useChat();

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Messages</h2>
      {users.length === 0 ? (
        <p style={{ color: '#aaa', textAlign: 'center', marginTop: '1rem' }}>
          No matched users found.
        </p>
      ) : (
        users.map((user) => (
          <div
            key={user.id}
            className={`sidebar-user ${selectedUser?.id === user.id ? 'active' : ''}`}
            onClick={() => {
              onSelect(user);
              setSelectedUser(user);
              console.log("✅ Selected user:", user);
            }}
          >
            <div className="avatar-ring">
              <img
                src={
                  user.profileImage || user.avatar || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'
                }
                alt={user.name || user.username || 'User'}
                className="sidebar-avatar"
              />
            </div>
            <div className="sidebar-username-container">
              <div className="sidebar-username">
                {user.name || user.username || 'Unknown User'}
              </div>
              <div className="sidebar-status online">●</div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default ChatSidebar;
