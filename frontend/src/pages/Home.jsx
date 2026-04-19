import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  Send, 
  User, 
  Bot, 
  Plus, 
  Activity,
  History,
  Layout,
  Cpu,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isBackendOnline, setIsBackendOnline] = useState(false);
  const [history, setHistory] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [user, setUser] = useState(null); // Mock user state for now
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get('http://localhost:5001/api/admin/tasks');
      setHistory(response.data);
    } catch (err) {
      console.error("Failed to fetch history");
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [messages]);

  const loadFromHistory = (task) => {
    try {
      const fullPlan = typeof task.full_plan === 'string' ? JSON.parse(task.full_plan) : task.full_plan;
      const userMessage = { role: 'user', content: task.content || task.title };
      const botMessage = { role: 'bot', content: fullPlan };
      setMessages([userMessage, botMessage]);
      setTimeout(scrollToBottom, 100);
    } catch (err) {
      console.error("Error loading history:", err);
    }
  };

  useEffect(() => {
    const checkBackend = async () => {
      try {
        await axios.get('http://localhost:5001/health');
        setIsBackendOnline(true);
      } catch (err) {
        setIsBackendOnline(false);
      }
    };
    checkBackend();
    const interval = setInterval(checkBackend, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userIdea = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userIdea }]);
    setIsLoading(true);

    try {
      const response = await axios.post('http://localhost:5001/api/predict', { 
        idea: userIdea,
        is_followup: messages.length > 0 
      });
      setMessages(prev => [...prev, { role: 'bot', content: response.data }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', content: "Error connecting to Lumina Engine.", error: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`lumina-chat-layout ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      {/* ChatGPT-Style Sidebar */}
      <aside className="chat-sidebar">
        <div className="sidebar-top">
          <div className="sidebar-brand">
            <Sparkles size={20} color="var(--accent-color)" />
            <span>Lumina</span>
          </div>
          <button className="new-chat-btn" onClick={() => { setMessages([]); setInput(''); }}>
            <Plus size={16} />
            <span>New Insight</span>
          </button>
        </div>

        <div className="history-section">
          <label>Recent Projects</label>
          <div className="history-list">
            {history.map(task => (
              <div key={task.id} className="history-item" onClick={() => loadFromHistory(task)}>
                <MessageSquare size={14} />
                <span>{task.title.replace('Project Roadmap: ', '').replace('Project Strategy: ', '')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className={`engine-status ${isBackendOnline ? 'online' : 'offline'}`}>
            <div className={`status-indicator ${isBackendOnline ? 'on' : 'off'}`} />
            <span>{isBackendOnline ? 'Lumina Engine Online' : 'Engine Offline'}</span>
          </div>
        </div>
      </aside>

      {/* Main Experience */}
      <main className="chat-main">
        {/* Top Navigation */}
        <nav className="top-nav">
          <button className="toggle-sidebar" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
            {isSidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>
        </nav>

        <div className="content-viewport">
          <AnimatePresence mode="wait">
            {messages.length === 0 ? (
              <motion.div 
                key="welcome"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="centered-welcome"
              >
                <div className="welcome-brand">
                  <Sparkles size={48} className="brand-icon" />
                  <h1>Architecting <span className="highlight">Tomorrow</span></h1>
                </div>
                <h2>Your vision, mathematically <span className="highlight">defined</span>.</h2>
                
                <div className="quick-options">
                  <div className="option-card" onClick={() => setInput("Architect a high-performance web app")}>
                    <Layout size={20} />
                    <p>Architect Plan</p>
                  </div>
                  <div className="option-card" onClick={() => setInput("Predict success of a fintech startup")}>
                    <Cpu size={20} />
                    <p>Tech Prediction</p>
                  </div>
                </div>

                <div className="welcome-input-wrap">
                  <form onSubmit={handleSubmit} className="hero-form">
                    <input 
                      type="text" 
                      placeholder="Message Lumina..." 
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                    />
                    <button type="submit" disabled={!input.trim() || isLoading}>
                      <Send size={18} />
                    </button>
                  </form>
                </div>
              </motion.div>
            ) : (
              <div className="chat-thread">
                {messages.map((msg, idx) => (
                  <div key={idx} className={`chat-row ${msg.role}`}>
                    <div className="chat-msg-container">
                      <div className="chat-avatar">
                        {msg.role === 'user' ? <div className="user-avatar">AD</div> : <Bot size={20} color="var(--accent)" />}
                      </div>
                      <div className="chat-text">
                        <div className="sender-name">{msg.role === 'user' ? 'You' : 'Lumina'}</div>
                        {msg.role === 'bot' && !msg.error ? (
                          <div className="roadmap-response">
                            <h2 className="roadmap-title">{msg.content.title}</h2>
                            <p className="roadmap-summary">{msg.content.summary}</p>
                            
                            {msg.content.scenarios && (
                              <div className="scenarios-container">
                                {msg.content.scenarios.map((s, i) => (
                                  <div key={i} className={`scenario-box ${s.type.toLowerCase()}`}>
                                    <div className="s-label">{s.type} Outcome</div>
                                    <div className="s-value">{s.rate} Success</div>
                                  </div>
                                ))}
                              </div>
                            )}

                            <div className="phases-stack">
                              {msg.content.phases.map((phase, pIdx) => (
                                <div key={pIdx} className="phase-block">
                                  <h4>{phase.title}</h4>
                                  <ul>
                                    {phase.tasks.map((task, tIdx) => <li key={tIdx}>{task}</li>)}
                                  </ul>
                                </div>
                              ))}
                            </div>
                            <div className="final-prediction">
                              <Zap size={14} />
                              <span>{msg.content.prediction}</span>
                            </div>
                          </div>
                        ) : (
                          <div className="plain-text">
                            {typeof msg.content === 'string' ? msg.content : JSON.stringify(msg.content)}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                {isLoading && (
                  <div className="chat-row bot loading">
                    <div className="chat-msg-container">
                      <div className="chat-avatar"><Bot size={20} color="var(--accent)" /></div>
                      <div className="loading-dots">
                        <span></span><span></span><span></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Floating Chat Input */}
        {messages.length > 0 && (
          <div className="sticky-bottom-input">
            <div className="input-wrap-inner">
              <form onSubmit={handleSubmit} className="chat-form">
                <input 
                  type="text" 
                  placeholder="Reply to Lumina..." 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" disabled={!input.trim() || isLoading}>
                  <Send size={18} />
                </button>
              </form>
              <div className="input-footer">Lumina can make mistakes. Check important info.</div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;
