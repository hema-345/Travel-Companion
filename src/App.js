import TripsPage from './pages/TripsPage';
import './App.css';
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/Landingpage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import Dashboard from './pages/Dashboard';
import RequireAuth from './routes/RequireAuth';
import ProfilePage from './pages/ProfilePage';
import MatchPage from './pages/MatchPage';
import ChatPage from './pages/ChatPage';


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<RequireAuth>
          <Dashboard /> </RequireAuth>} />
          <Route path="/trips" element={<TripsPage />} />
        <Route path="/profile" element={<ProfilePage />} /> 
        <Route path="/matches" element={<MatchPage />} /> 
        <Route path="/chat" element={<ChatPage />} />

         
      </Routes>
    </Router>
  );
}

export default App;
