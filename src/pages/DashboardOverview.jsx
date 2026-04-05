import React from 'react';
import { Users, UserPlus, Activity, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import '../styles/pages.css';

const data = [
  { name: 'Mon', users: 4000, active: 2400 },
  { name: 'Tue', users: 3000, active: 1398 },
  { name: 'Wed', users: 2000, active: 9800 },
  { name: 'Thu', users: 2780, active: 3908 },
  { name: 'Fri', users: 1890, active: 4800 },
  { name: 'Sat', users: 2390, active: 3800 },
  { name: 'Sun', users: 3490, active: 4300 },
];

export default function DashboardOverview() {
  return (
    <div className="dashboard-page">
      <div className="metric-cards">
        <div className="glass-panel metric-card">
          <div className="metric-icon-wrapper" style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--accent-primary)' }}>
            <Users size={24} />
          </div>
          <div className="metric-info">
            <h3>Total Users</h3>
            <p className="metric-value">24,593</p>
            <span className="metric-trend positive"><TrendingUp size={16}/> +12% this week</span>
          </div>
        </div>
        
        <div className="glass-panel metric-card">
          <div className="metric-icon-wrapper" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)' }}>
            <UserPlus size={24} />
          </div>
          <div className="metric-info">
            <h3>New Users (Daily)</h3>
            <p className="metric-value">845</p>
            <span className="metric-trend positive"><TrendingUp size={16}/> +5% today</span>
          </div>
        </div>
        
        <div className="glass-panel metric-card">
          <div className="metric-icon-wrapper" style={{ background: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)' }}>
            <Activity size={24} />
          </div>
          <div className="metric-info">
            <h3>Active Users</h3>
            <p className="metric-value">12,430</p>
            <span className="metric-trend negative">-2% vs last week</span>
          </div>
        </div>
      </div>
      
      <div className="dashboard-charts">
        <div className="glass-panel chart-container">
          <h3 className="section-title">User Activity Overview</h3>
          <div className="chart-wrapper">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent-primary)" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="var(--accent-primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#c026d3" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#c026d3" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" />
                <YAxis stroke="var(--text-muted)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(30, 30, 45, 0.9)', border: '1px solid var(--border-light)', borderRadius: '8px' }} 
                  itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Area type="monotone" dataKey="users" stroke="var(--accent-primary)" fillOpacity={1} fill="url(#colorUsers)" />
                <Area type="monotone" dataKey="active" stroke="#c026d3" fillOpacity={1} fill="url(#colorActive)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
