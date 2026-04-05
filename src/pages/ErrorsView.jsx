import React from 'react';
import { Search, AlertOctagon, Terminal, Bug } from 'lucide-react';
import '../styles/pages.css';

const mockErrors = [
  { id: 'ERR-592', timestamp: '2023-10-14 10:42:01', type: 'API', context: 'Generation Failed (JOB-9920)', message: 'OpenAI API Timeout Error (504). Upstream provider took too long to respond.', severity: 'High' },
  { id: 'ERR-591', timestamp: '2023-10-14 09:15:33', type: 'Webhook', context: 'WhatsApp Notification', message: 'Failed to deliver message to +61 412... User blocked the bot.', severity: 'Medium' },
  { id: 'ERR-590', timestamp: '2023-10-13 22:04:12', type: 'Parsing', context: 'PDF Extraction', message: 'Malformed PDF structure. Could not extract text layer from uploaded document.', severity: 'Low' },
];

export default function ErrorsView() {
  return (
    <div className="page-container glass-panel" style={{ padding: '24px' }}>
      <div className="page-toolbar">
        <div className="search-bar" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search errors..." />
        </div>
        <div className="toolbar-actions">
           <button className="btn btn-secondary" style={{ color: 'var(--danger)', borderColor: 'rgba(239, 68, 68, 0.3)' }}><AlertOctagon size={18} /> Clear Resolved</button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {mockErrors.map(err => (
          <div key={err.id} className="glass-panel" style={{ padding: '20px', borderLeft: `4px solid ${err.severity === 'High' ? 'var(--danger)' : err.severity === 'Medium' ? 'var(--warning)' : 'var(--info)'}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', margin: '0 0 12px 0', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span className={`custom-badge ${err.severity === 'High' ? 'danger' : 'warning'}`}>{err.severity} severity</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{err.timestamp}</span>
              </div>
              <span style={{ fontFamily: 'monospace', color: 'var(--text-secondary)' }}>{err.id}</span>
            </div>
            
            <h4 style={{ margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {err.type === 'API' ? <Terminal size={16} color="var(--danger)"/> : <Bug size={16} color="var(--warning)"/>}
              {err.context}
            </h4>
            
            <div style={{ background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px', fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {err.message}
            </div>
            
            <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
              <button className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Acknowledge</button>
              <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>View Stack Trace</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
