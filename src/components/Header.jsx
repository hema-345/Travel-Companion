import React from 'react';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const Header = ({ username }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <Navbar.Brand href="/">🌍 Travel Companion</Navbar.Brand>
        <Nav className="ml-auto">
          <Navbar.Text className="me-3 text-white">
            Welcome, {username}
          </Navbar.Text>
          <Button onClick={handleLogout} variant="outline-light" size="sm">
            Logout
          </Button>
        </Nav>
      </Container>
    </Navbar>
  );
};

export default Header;
