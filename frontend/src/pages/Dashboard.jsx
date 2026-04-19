import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  FolderRoot, 
  Plus, 
  Search, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  MoreVertical,
  LogOut
} from 'lucide-react';
import { workspaces as workspaceApi, tasks as taskApi } from '../api';
import './Dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [workspaces, setWorkspaces] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Since we don't have a login flow in this demo yet, 
        // we'll fallback to mock data if the API fails (no token)
        const wsRes = await workspaceApi.getAll();
        setWorkspaces(wsRes.data);
        
        if (wsRes.data.length > 0) {
          const taskRes = await taskApi.getByWorkspace(wsRes.data[0].id);
          setTasks(taskRes.data);
        }
      } catch (err) {
        console.log('API not reachable or unauthorized, using demo data');
        setWorkspaces([
          { id: 1, name: 'Personal Projects', description: 'Ideas and side projects' },
          { id: 2, name: 'Work Tasks', description: 'Quarterly goals and syncs' }
        ]);
        setTasks([
          { id: 101, title: 'Refactor Auth System', status: 'in-progress', priority: 'high', ai_tags: 'security, backend' },
          { id: 102, title: 'Design Lumina UI', status: 'pending', priority: 'medium', ai_tags: 'design, creative' },
          { id: 103, title: 'Setup SQLite DB', status: 'completed', priority: 'medium', ai_tags: 'db, infra' }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar glass-card">
        <div className="brand">
          <div className="logo-icon">
            <Sparkles size={24} color="var(--accent)" />
          </div>
          <span className="brand-name">Lumina</span>
        </div>

        <nav className="nav-menu">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </button>
          <button 
            className={`nav-item ${activeTab === 'workspaces' ? 'active' : ''}`}
            onClick={() => setActiveTab('workspaces')}
          >
            <FolderRoot size={20} />
            <span>Workspaces</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item logout">
            <LogOut size={20} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="content-header">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input type="text" placeholder="Search tasks, ideas..." />
          </div>
          <div className="user-profile">
            <div className="avatar">AD</div>
          </div>Header
        </header>

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="content-body"
        >
          <div className="section-title">
            <h1>Good evening, Anvesha</h1>
            <p>You have 3 active tasks across 2 workspaces.</p>
          </div>

          <div className="grid-container">
            {/* Left: Workspaces */}
            <div className="workspace-column">
              <div className="column-header">
                <h2>Workspaces</h2>
                <button className="add-btn"><Plus size={18} /></button>
              </div>
              <div className="workspace-list">
                {workspaces.map((ws) => (
                  <motion.div 
                    key={ws.id}
                    whileHover={{ scale: 1.02 }}
                    className="ws-card glass-card"
                  >
                    <h3>{ws.name}</h3>
                    <p>{ws.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right: Tasks */}
            <div className="task-column">
              <div className="column-header">
                <h2>Active Tasks</h2>
                <button className="add-btn"><Plus size={18} /></button>
              </div>
              <div className="task-list">
                <AnimatePresence>
                  {tasks.map((task) => (
                    <motion.div 
                      key={task.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="task-item glass-card"
                    >
                      <div className="task-status">
                        {task.status === 'completed' ? <CheckCircle2 size={20} color="#10b981" /> : <Clock size={20} color="#f59e0b" />}
                      </div>
                      <div className="task-info">
                        <h4>{task.title}</h4>
                        <div className="task-meta">
                          <span className={`priority ${task.priority}`}>{task.priority}</span>
                          <span className="tags">{task.ai_tags}</span>
                        </div>
                      </div>
                      <button className="more-btn"><MoreVertical size={18} /></button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.section>
      </main>
    </div>
  );
};

export default Dashboard;
