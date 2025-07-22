import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserCard from '../components/UserCard';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import './MatchPage.css';

function MatchPage() {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    axios
      .get('http://localhost:8080/api/matches', {
        headers: {
          Authorization: `Bearer ${token}`,
 // ✅ Fixed here with backticks
        },
      })
      .then((res) => setUsers(res.data))
      .catch((err) => console.error("Error fetching matches:", err));
  }, []);

  return (
    <div className="match-page">
      <div className="container">
        <div className="top-bar-flex">
          <div className="arrow-wrapper">
            <button className="back-button" onClick={() => navigate(-1)}>
              <FaArrowLeft className="arrow-icon" />
            </button>
          </div>
          <h2 className="match-title">Your Travel Matches</h2>
        </div>

        <div className="match-grid">
          {users.length > 0 ? (
            users.map((user) => (
              <div className="user-card" key={user.id}>
                <UserCard user={user} />
              </div>
            ))
          ) : (
            <p className="text-center">No matching users found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default MatchPage;
