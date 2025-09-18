import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import mockData from '../../data/mockData';
import './Login.css';

const Login = ({ onLoginSuccess, showLogoutSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [logoutMessage, setLogoutMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (showLogoutSuccess) {
      setLogoutMessage('Logout successful!');
      const timer = setTimeout(() => setLogoutMessage(''), 3000);
      return () => clearTimeout(timer);
    }
  }, [showLogoutSuccess]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email && !password) {
      alert('Please enter email and password');
    } else if (!email) {
      alert('Please enter email');
    } else if (!password) {
      alert('Please enter password');
    } else {
      const user = mockData.find(user => user.email === email && user.password === password);
      if (user) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        onLoginSuccess();
        navigate('/home');
      } else {
        alert('Invalid email or password');
      }
    }
  };

  return (
    <div className="login-container">
      {logoutMessage && (
        <div className="logout-success-message">
          {logoutMessage}
        </div>
      )}
      <form onSubmit={handleLogin} className="login-form">
        <h2>Login</h2>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
        />
        <button type="submit" className="login-button">Login</button>
      </form>
    </div>
  );
};

export default Login;