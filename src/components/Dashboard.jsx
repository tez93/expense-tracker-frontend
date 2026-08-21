import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="page-container">
      <header className="navbar">
        <div className="navbar-title">
          <h1>Expense Tracker</h1>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>

      <main className="login-body">
        <div className="login-card dashboard-card">
          <h2>Welcome, {user.username}!</h2>
          <p style={{ marginTop: '10px', color: '#555' }}>
            User ID: <strong>{user.id}</strong> | Email: <strong>{user.email}</strong>
          </p>
          <div style={{ marginTop: '20px', padding: '15px', background: '#e9ecef', borderRadius: '6px' }}>
            Authentication Complete! Next up: Expense Management.
          </div>
        </div>
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Expense Tracker. All rights reserved.</p>
      </footer>
    </div>
  );
}