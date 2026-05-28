import React from 'react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Servers', value: '12,450', trend: '+124 this week', color: 'primary' },
    { label: 'Applications', value: '342', trend: '+5 this week', color: 'secondary' },
    { label: 'Environments', value: '5', trend: 'PROD, DEV, QA...', color: 'accent' },
    { label: 'Pending Syncs', value: '2', trend: 'ServiceNow in 2hrs', color: 'danger' }
  ];

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="stats-grid">
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card glass-panel">
            <h3 className="stat-label">{stat.label}</h3>
            <div className={`stat-value text-${stat.color}`}>{stat.value}</div>
            <div className="stat-trend">{stat.trend}</div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="chart-card glass-panel">
          <h3>OS Distribution</h3>
          <div className="mock-chart pie"></div>
        </div>
        <div className="chart-card glass-panel">
          <h3>Servers by Environment</h3>
          <div className="mock-chart bar"></div>
        </div>
      </div>

      <style jsx>{`
        .dashboard-container {
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          height: 100%;
          overflow-y: auto;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
        }

        .stat-card {
          padding: 1.5rem;
          border-radius: var(--border-radius-md);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          transition: transform 0.2s;
        }

        .stat-card:hover {
          transform: translateY(-5px);
        }

        .stat-label {
          color: var(--text-secondary);
          font-size: 1rem;
          font-weight: 500;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
        }
        
        .text-primary { color: var(--color-primary); }
        .text-secondary { color: var(--color-secondary); }
        .text-accent { color: var(--color-accent); }
        .text-danger { color: var(--color-danger); }

        .stat-trend {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .charts-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 1.5rem;
        }

        .chart-card {
          padding: 1.5rem;
          border-radius: var(--border-radius-md);
          height: 350px;
          display: flex;
          flex-direction: column;
        }

        .chart-card h3 {
          margin-bottom: 1.5rem;
          font-weight: 600;
        }

        .mock-chart {
          flex: 1;
          border-radius: var(--border-radius-sm);
          background: var(--bg-input);
          position: relative;
          overflow: hidden;
        }

        .mock-chart.pie::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 200px;
          height: 200px;
          border-radius: 50%;
          background: conic-gradient(
            var(--color-primary) 0% 45%,
            var(--color-secondary) 45% 75%,
            var(--color-accent) 75% 100%
          );
        }

        .mock-chart.bar {
          display: flex;
          align-items: flex-end;
          justify-content: space-around;
          padding: 1rem;
        }

        .mock-chart.bar::before {
          content: '';
          width: 40px; height: 80%; background: var(--color-primary);
          border-radius: 4px 4px 0 0;
        }
        .mock-chart.bar::after {
          content: '';
          width: 40px; height: 40%; background: var(--color-secondary);
          border-radius: 4px 4px 0 0;
          box-shadow: -80px 30px 0 var(--color-accent), 80px -20px 0 var(--color-danger);
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
