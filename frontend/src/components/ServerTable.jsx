import React, { useState, useEffect } from 'react';

const ServerTable = () => {
  const [servers, setServers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Mock Data Fetching
    setTimeout(() => {
      setServers([
        { id: 1, hostname: 'APP-PROD-001', ip_address: '10.0.1.10', os: 'Linux RHEL 8', environment: 'PROD', application: 'Payments', owner: 'Alice Smith' },
        { id: 2, hostname: 'DB-PROD-001', ip_address: '10.0.1.20', os: 'Windows 2022', environment: 'PROD', application: 'Payments', owner: 'Bob Jones' },
        { id: 3, hostname: 'APP-DEV-001', ip_address: '10.0.2.10', os: 'Linux RHEL 8', environment: 'DEV', application: 'Booking', owner: 'Charlie Brown' },
        { id: 4, hostname: 'APP-DR-001', ip_address: '10.0.3.10', os: 'Linux RHEL 8', environment: 'DR', application: 'Booking', owner: 'Alice Smith' },
      ]);
      setIsLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="table-container animate-fade-in">
      <div className="table-header">
        <div className="search-bar">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search servers by hostname, IP..." />
        </div>
        <div className="actions">
          <button className="btn-outline">Filters</button>
          <button className="btn-primary">Export CSV</button>
        </div>
      </div>

      <div className="table-wrapper glass-panel">
        {isLoading ? (
          <div className="loading-state">Loading inventory...</div>
        ) : (
          <table className="server-table">
            <thead>
              <tr>
                <th>Hostname</th>
                <th>IP Address</th>
                <th>Environment</th>
                <th>Application</th>
                <th>OS</th>
                <th>Owner</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {servers.map((server) => (
                <tr key={server.id}>
                  <td className="hostname">{server.hostname}</td>
                  <td>{server.ip_address}</td>
                  <td>
                    <span className={`badge env-${server.environment.toLowerCase()}`}>
                      {server.environment}
                    </span>
                  </td>
                  <td>{server.application}</td>
                  <td>{server.os}</td>
                  <td>{server.owner}</td>
                  <td><span className="status-indicator online"></span></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style jsx>{`
        .table-container {
          padding: 2rem;
          height: 100%;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .table-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .search-bar {
          background: var(--bg-panel);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          width: 300px;
        }

        .search-bar input {
          border: none;
          background: transparent;
          color: var(--text-primary);
          outline: none;
          width: 100%;
        }

        .actions {
          display: flex;
          gap: 1rem;
        }

        .btn-outline {
          background: transparent;
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
        }

        .btn-primary {
          background: var(--color-primary);
          color: white;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-sm);
          cursor: pointer;
        }

        .table-wrapper {
          flex: 1;
          overflow: auto;
          border-radius: var(--border-radius-md);
        }

        .server-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .server-table th {
          background: var(--bg-input);
          padding: 1rem 1.5rem;
          font-weight: 600;
          color: var(--text-secondary);
          border-bottom: 1px solid var(--border-color);
          position: sticky;
          top: 0;
        }

        .server-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
          color: var(--text-primary);
        }

        .server-table tr:hover td {
          background: var(--bg-input);
        }

        .hostname {
          font-weight: 500;
          color: var(--color-primary);
          cursor: pointer;
        }

        .badge {
          padding: 0.25rem 0.75rem;
          border-radius: 99px;
          font-size: 0.85rem;
          font-weight: 500;
        }

        .env-prod { background: rgba(16, 185, 129, 0.1); color: #10b981; }
        .env-dev { background: rgba(59, 130, 246, 0.1); color: #3b82f6; }
        .env-dr { background: rgba(239, 68, 68, 0.1); color: #ef4444; }

        .status-indicator {
          display: inline-block;
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }
        
        .status-indicator.online { background: #10b981; }
        .loading-state {
          padding: 3rem;
          text-align: center;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default ServerTable;
