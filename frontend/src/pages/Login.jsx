import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="auth-card glass-card"
      >
        <div className="auth-header">
          <Sparkles size={32} color="var(--accent)" />
          <h1>Welcome Back</h1>
          <p>Login to continue to Lumina</p>
        </div>
        
        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Enter your username" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary auth-btn">Sign In</button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <a href="/register">Create one</a></p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
