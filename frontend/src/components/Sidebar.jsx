import React from 'react';

const Sidebar = ({ activeTab, setActiveTab, toggleTheme, theme }) => {
  const navItems = [
    { id: 'chat', label: 'AI Chat', icon: '💬' },
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'servers', label: 'Inventory', icon: '🖥️' }
  ];

  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-icon"></div>
        <h1>Travelport AI</h1>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
            onClick={() => setActiveTab(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>
      </div>

      <style jsx>{`
        .sidebar {
          width: var(--sidebar-width);
          display: flex;
          flex-direction: column;
          border-right: 1px solid var(--border-color);
          z-index: 20;
        }

        .sidebar-header {
          height: var(--header-height);
          display: flex;
          align-items: center;
          padding: 0 1.5rem;
          gap: 0.75rem;
          border-bottom: 1px solid var(--border-color);
        }

        .logo-icon {
          width: 24px;
          height: 24px;
          background: linear-gradient(45deg, var(--color-primary), var(--color-secondary));
          border-radius: 6px;
          transform: rotate(45deg);
        }

        .sidebar-header h1 {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.5px;
        }

        .sidebar-nav {
          padding: 1.5rem 1rem;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.875rem 1rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 1rem;
          font-weight: 500;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .nav-item:hover {
          background: var(--bg-input);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: var(--color-primary);
          color: white;
        }

        .sidebar-footer {
          padding: 1.5rem 1rem;
          border-top: 1px solid var(--border-color);
        }

        .theme-toggle {
          width: 100%;
          padding: 0.75rem;
          background: var(--bg-input);
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          border-radius: var(--border-radius-sm);
          cursor: pointer;
          font-weight: 500;
          transition: all 0.2s;
        }

        .theme-toggle:hover {
          background: var(--bg-panel);
          border-color: var(--text-secondary);
        }
      `}</style>
    </aside>
  );
};

export default Sidebar;
