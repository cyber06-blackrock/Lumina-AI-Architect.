import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './Auth.css';

const Register = () => {
  const navigate = useNavigate();

  return (
    <div className="auth-container">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="auth-card glass-card"
      >
        <div className="auth-header">
          <Sparkles size={32} color="var(--accent)" />
          <h1>Create Account</h1>
          <p>Join Lumina to organize your ideas</p>
        </div>
        
        <form className="auth-form" onSubmit={(e) => { e.preventDefault(); navigate('/'); }}>
          <div className="form-group">
            <label>Username</label>
            <input type="text" placeholder="Choose a username" required />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="email@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" className="btn-primary auth-btn">Get Started</button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <a href="/login">Sign in</a></p>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
