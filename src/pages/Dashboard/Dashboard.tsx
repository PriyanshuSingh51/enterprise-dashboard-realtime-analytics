import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboard } from '@features/dashboard/hooks/useDashboard';
import { useWebSocket } from '@hooks/useWebSocket';

const Dashboard: React.FC = () => {
  const { stats, chartData, loading, error } = useDashboard('2026-01-01', '2026-12-31');
  useWebSocket(import.meta.env.VITE_WS_URL || 'wss://api.example.com/ws');

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="dashboard-page">
      <h1>Dashboard</h1>
      {stats && (
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Active Users</h3>
            <p>{stats.activeUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Revenue</h3>
            <p>${stats.revenue.toLocaleString()}</p>
          </div>
          <div className="stat-card">
            <h3>Conversion Rate</h3>
            <p>{stats.conversionRate}%</p>
          </div>
        </div>
      )}
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="timestamp" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#1976d2" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Dashboard;
