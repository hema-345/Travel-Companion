import React from 'react';
import './UserCard.css';
import { useNavigate } from 'react-router-dom';
import { useChat } from '../context/ChatContext';

function UserCard({ user }) {
  const navigate = useNavigate();
  const { setSelectedUser } = useChat();

  const handleStartChat = () => {
    setSelectedUser(user);
    navigate('/chat');
  };

  return (
    <div className="card user-card">
      <img
        src={user.profileImage || 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png'}
        className="card-img-top"
        alt={`${user.name}'s profile`}
      />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text">
          <strong>Location:</strong> {user.location} <br />
          <strong>Destination:</strong> {user.destination} <br />
          <strong>Travel Dates:</strong> {user.fromDate} to {user.toDate} <br />
          <strong>Interests:</strong> {user.interests?.join(', ')}
        </p>
        <button className="btn btn-primary w-100 mt-2" onClick={handleStartChat}>
          Chat
        </button>
      </div>
    </div>
  );
}

export default UserCard;
