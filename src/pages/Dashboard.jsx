import React, { useEffect, useState } from 'react';
import { Container, Button } from 'react-bootstrap';
import { FaPlane, FaUserFriends, FaComments, FaUser } from 'react-icons/fa';
import { getUserDetails } from '../services/auth-service';

import { parseJwt } from '../utils/jwtUtils';

const token = localStorage.getItem('token');
const userPayload = parseJwt(token);

console.log("Decoded JWT:", userPayload);  // Optional debugging


const Dashboard = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;
      const userData = await getUserDetails(token);
      if (userData) setUser(userData);
    };
    fetchUser();
  }, []);

  const backgroundStyle = {
    backgroundImage:
      'url("https://png.pngtree.com/back_origin_pic/04/34/96/537122324b399fc23404c90e5fa1f5e5.jpg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    color: 'white',
    padding: '2rem',
    position: 'relative',
  };

  const topBarStyle = {
    position: 'absolute',
    top: '15px',
    right: '20px',
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    color: 'white',
    fontSize: '1rem',
  };

  const headingStyle = {
    fontSize: '2.5rem',
    fontWeight: 'bold',
    marginBottom: '10px',
    textAlign: 'left',
    color: '#111827',
  };

  const quoteStyle = {
  fontSize: '1.6rem',
  fontFamily: `'Dancing Script', cursive`,  // ✅ This is correct
  color: '#000',
  textAlign: 'center',
  margin: '20px 0 60px',
};


  const cardStyle = {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: '25px 15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    borderRadius: '12px',
    color: '#1e293b',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'space-between',
    textAlign: 'center',
    border: '1px solid #cbd5e1',
    width: '200px',
    height: '220px',
    flex: '0 0 auto',
  };

  const cards = [
    {
      title: 'My Trips',
      text: 'Plan, view and manage your trips.',
      icon: <FaPlane size={30} />,
      link: '/trips',
    },
    {
      title: 'Find Companion',
      text: 'Search travel buddies with matching interests.',
      icon: <FaUserFriends size={30} />,
      link: '/matches',
    },
    {
      title: 'Chat',
      text: 'Message and connect in real-time.',
      icon: <FaComments size={30} />,
      link: '/chat',
    },
    {
      title: 'My Profile',
      text: 'Edit your travel interests & bio.',
      icon: <FaUser size={30} />,
      link: '/profile',
    },
  ];

  return (
    <div style={backgroundStyle}>
      {/* Top Right: Welcome + Logout */}
      <div style={topBarStyle}>
        <span>
          Welcome, <strong>{user?.name}</strong>
        </span>
        <Button
          variant="outline-light"
          size="sm"
          onClick={() => {
            localStorage.removeItem('token');
            window.location.href = '/login';
          }}
        >
          Logout
        </Button>
      </div>

      {/* Heading */}
      <h1 style={headingStyle}>🌍Travel Companion</h1>

      {/* Quote */}
      <div style={quoteStyle}>“Two backpacks, one adventure.”</div>

      {/* Cards - moved down */}
      <div style={{ marginTop: '150px' }}>
        <Container fluid className="px-0 d-flex justify-content-center">
          <div
            style={{
              display: 'flex',
              gap: '20px',
              overflowX: 'auto',
              paddingBottom: '20px',
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {cards.map((card, index) => (
              <div key={index} style={cardStyle}>
                <div>{card.icon}</div>
                <h5 className="mt-3 fw-bold">{card.title}</h5>
                <p className="mb-3">{card.text}</p>
                <Button href={card.link} variant="primary" size="sm">
                  Go
                </Button>
              </div>
            ))}
          </div>
        </Container>
      </div>
    </div>
  );
};

export default Dashboard;