import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Briefcase, Clock, FileText } from 'lucide-react';
import '../styles/pages.css';

export default function UserDetail() {
  const { id } = useParams();

  return (
    <div className="page-container">
      <Link to="/users" className="btn btn-secondary" style={{ width: 'fit-content', marginBottom: '20px' }}>
        <ArrowLeft size={18} /> Back to Users
      </Link>

      <div className="dashboard-page" style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
        {/* Sidebar Info */}
        <div className="glass-panel" style={{ padding: '24px', height: 'fit-content' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '24px', marginBottom: '24px' }}>
            <div className="avatar" style={{ width: '80px', height: '80px', fontSize: '2rem', marginBottom: '16px' }}>U{id}</div>
            <h2 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>alex@example.com</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '12px' }}>+1 234 567 890</p>
            <span className="custom-badge success">Active Now</span>
          </div>

          <div>
            <h3 style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '16px', textTransform: 'uppercase' }}>Details</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Signed Up</span>
              <span>Oct 12, 2023</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span style={{ color: 'var(--text-muted)' }}>Location</span>
              <span>New York, USA</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: 'var(--text-muted)' }}>Platform</span>
              <span>WhatsApp</span>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {/* Quick Stats */}
          <div className="metric-cards" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="glass-panel metric-card" style={{ padding: '20px' }}>
              <div className="metric-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.1)', color: 'var(--info)' }}>
                <MessageSquare size={24} />
              </div>
              <div className="metric-info">
                <h3>Total Sessions</h3>
                <p className="metric-value">12</p>
              </div>
            </div>
            <div className="glass-panel metric-card" style={{ padding: '20px' }}>
              <div className="metric-icon-wrapper" style={{ background: 'rgba(124, 58, 237, 0.1)', color: 'var(--accent-primary)' }}>
                <Briefcase size={24} />
              </div>
              <div className="metric-info">
                <h3>Resumes Tailored</h3>
                <p className="metric-value">4</p>
              </div>
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 className="section-title">Recent Activity</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative', paddingLeft: '16px', borderLeft: '2px solid var(--border-light)' }}>
              
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-25px', top: '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--accent-primary)', border: '4px solid var(--bg-panel)' }}></div>
                <p style={{ margin: 0, fontWeight: 500 }}>Completed Resume Job #1042</p>
                <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}><Clock size={12} style={{ display: 'inline', marginRight: '4px' }}/> 2 mins ago</p>
              </div>
              
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-25px', top: '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--info)', border: '4px solid var(--bg-panel)' }}></div>
                <p style={{ margin: 0, fontWeight: 500 }}>Started new session via WhatsApp</p>
                <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}><Clock size={12} style={{ display: 'inline', marginRight: '4px' }}/> 15 mins ago</p>
              </div>

              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: '-25px', top: '2px', width: '16px', height: '16px', borderRadius: '50%', background: 'var(--text-muted)', border: '4px solid var(--bg-panel)' }}></div>
                <p style={{ margin: 0, fontWeight: 500 }}>Uploaded base resume PDF</p>
                <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)', fontSize: '0.85rem' }}><Clock size={12} style={{ display: 'inline', marginRight: '4px' }}/> 2 hours ago</p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
