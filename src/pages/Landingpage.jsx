import './Landingpage.css';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="landing-container">
      <h1 className="landing-title">Travel Companion Finder</h1>
      <p className="landing-subtitle">
        Connect with like-minded travelers and plan amazing trips together.
      </p>
      <div className="landing-buttons">
        <Link to="/register">
          <button className="landing-button primary">Sign Up</button>
        </Link>
        <Link to="/login">
          <button className="landing-button secondary">Login</button>
        </Link>
        
        
      </div>
    </div>
  );
}
