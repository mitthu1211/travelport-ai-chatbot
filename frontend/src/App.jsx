import { useState, useEffect } from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import ServerTable from './components/ServerTable';
import Dashboard from './components/Dashboard';

function App() {
  const [activeTab, setActiveTab] = useState('chat');
  const [theme, setTheme] = useState('dark');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Mock Authentication for MVP
  if (!isAuthenticated) {
    return (
      <div className="login-container animate-fade-in">
        <div className="login-box glass-panel">
          <div className="logo-area">
            <div className="logo-icon"></div>
            <h1>Travelport AI</h1>
          </div>
          <p>Enterprise Infrastructure Intelligence</p>
          <button className="btn-primary" onClick={() => setIsAuthenticated(true)}>
            Sign In with SSO
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        toggleTheme={toggleTheme}
        theme={theme}
      />
      <main className="main-content">
        <header className="top-header glass-panel">
          <h2>
            {activeTab === 'chat' && 'AI Assistant'}
            {activeTab === 'dashboard' && 'Infrastructure Dashboard'}
            {activeTab === 'servers' && 'Server Inventory'}
          </h2>
          <div className="user-profile">
            <span className="user-avatar">AD</span>
            <span>Admin User</span>
          </div>
        </header>
        
        <div className="content-area">
          {activeTab === 'chat' && <ChatWindow />}
          {activeTab === 'dashboard' && <Dashboard />}
          {activeTab === 'servers' && <ServerTable />}
        </div>
      </main>

      <style jsx>{`
        .app-container {
          display: flex;
          height: 100vh;
          width: 100vw;
          overflow: hidden;
        }

        .main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: var(--bg-main);
          position: relative;
        }

        .top-header {
          height: var(--header-height);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 2rem;
          border-bottom: 1px solid var(--border-color);
          z-index: 10;
        }

        .top-header h2 {
          font-weight: 600;
          font-size: 1.25rem;
          background: linear-gradient(to right, var(--color-primary), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .user-profile {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-weight: 500;
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: var(--color-primary);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .content-area {
          flex: 1;
          overflow: hidden;
          position: relative;
        }

        /* Login Styles */
        .login-container {
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, var(--bg-main) 0%, var(--bg-panel) 100%);
        }

        .login-box {
          padding: 3rem;
          border-radius: var(--border-radius-lg);
          text-align: center;
          width: 100%;
          max-width: 450px;
        }

        .logo-area {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
          border-radius: 8px;
          transform: rotate(45deg);
        }

        .login-box p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .btn-primary {
          background: var(--color-primary);
          color: white;
          border: none;
          padding: 0.875rem 1.5rem;
          border-radius: var(--border-radius-sm);
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          width: 100%;
          transition: background 0.2s, transform 0.1s;
        }

        .btn-primary:hover {
          background: var(--color-primary-hover);
        }
        
        .btn-primary:active {
          transform: scale(0.98);
        }
      `}</style>
    </div>
  );
}

export default App;
