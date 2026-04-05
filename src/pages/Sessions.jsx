import React, { useState } from 'react';
import { Search, Filter, Send } from 'lucide-react';
import '../styles/pages.css';

const mockSessions = [
  { id: 'S-10492', user: 'Alex', lastMessage: 'Can you update my resume for a PM role?', time: '2m ago', unread: true },
  { id: 'S-10491', user: 'Sarah J.', lastMessage: 'Thanks, the generated resume looks great!', time: '1h ago', unread: false },
  { id: 'S-10490', user: 'Mike T.', lastMessage: 'Here is my base PDF.', time: 'Yesterday', unread: false },
];

export default function Sessions() {
  const [activeSession, setActiveSession] = useState(mockSessions[0]);

  return (
    <div className="page-container glass-panel" style={{ display: 'flex', height: 'calc(100vh - 120px)', padding: 0, overflow: 'hidden' }}>
      
      {/* Sessions List */}
      <div style={{ width: '320px', borderRight: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>
          <div className="search-bar" style={{ background: 'rgba(0,0,0,0.2)', width: '100%' }}>
            <Search size={16} className="search-icon" />
            <input type="text" placeholder="Search chats..." />
          </div>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {mockSessions.map(session => (
            <div 
              key={session.id}
              onClick={() => setActiveSession(session)}
              style={{ 
                padding: '16px', 
                borderBottom: '1px solid rgba(255,255,255,0.05)', 
                cursor: 'pointer',
                background: activeSession.id === session.id ? 'rgba(255,255,255,0.05)' : 'transparent'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontWeight: 600, color: session.unread ? 'var(--text-primary)' : 'var(--text-secondary)' }}>{session.user}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{session.time}</span>
              </div>
              <p style={{ margin: 0, fontSize: '0.85rem', color: session.unread ? 'var(--text-primary)' : 'var(--text-muted)', display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {session.lastMessage}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Chat View */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'transparent' }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0 }}>{activeSession.user} <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginLeft: '8px' }}>{activeSession.id}</span></h3>
          <button className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>View Profile</button>
        </div>
        
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Mock Messages */}
          <div style={{ alignSelf: 'flex-start', maxWidth: '75%' }}>
            <div style={{ background: 'var(--bg-panel)', padding: '12px 16px', borderRadius: '16px 16px 16px 0', border: '1px solid var(--border-light)' }}>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Here is my base PDF. Can you update my resume for a PM role at Google?</p>
            </div>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginLeft: '4px', marginTop: '4px', display: 'block' }}>2 mins ago</span>
          </div>

          <div style={{ alignSelf: 'flex-end', maxWidth: '75%' }}>
            <div style={{ background: 'var(--accent-primary)', padding: '12px 16px', borderRadius: '16px 16px 0 16px' }}>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'white' }}>Absolutely! Processing your resume against the target role now. This normally takes about 30 seconds.</p>
            </div>
          </div>
        </div>

        <div style={{ padding: '20px', borderTop: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <input type="text" placeholder="Type a message..." style={{ flex: 1, background: 'var(--bg-panel)', border: '1px solid var(--border-light)', borderRadius: '100px', padding: '12px 20px', color: 'var(--text-primary)', outline: 'none' }} />
            <button className="btn btn-primary" style={{ borderRadius: '50%', width: '48px', height: '48px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
