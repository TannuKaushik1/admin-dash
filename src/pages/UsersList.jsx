import React, { useState } from 'react';
import { Search, Filter, MoreHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

const mockUsers = [
  { id: 1, email: 'alex@example.com', phone: '+1 234 567 890', signup: '2023-10-12', lastActive: '2 mins ago', sessions: 12 },
  { id: 2, email: 'sarah.j@example.com', phone: '+1 987 654 321', signup: '2023-10-10', lastActive: '1 hr ago', sessions: 8 },
  { id: 3, email: 'mike_t@example.com', phone: '+44 7700 900077', signup: '2023-10-05', lastActive: 'Yesterday', sessions: 24 },
  { id: 4, email: 'emma.w@example.com', phone: '+61 412 345 678', signup: '2023-09-28', lastActive: '3 days ago', sessions: 5 },
  { id: 5, email: 'd.chen@example.com', phone: '+86 139 1099 8888', signup: '2023-09-15', lastActive: '1 week ago', sessions: 42 },
];

export default function UsersList() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="page-container glass-panel" style={{ padding: '24px' }}>
      <div className="page-toolbar">
        <div className="search-bar" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <Search size={18} className="search-icon" />
          <input 
            type="text" 
            placeholder="Search users by email or phone..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="btn btn-secondary"><Filter size={18} /> Filters</button>
          <button className="btn btn-primary">Export CSV</button>
        </div>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Phone</th>
              <th>Signup Date</th>
              <th>Last Active</th>
              <th>Total Sessions</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockUsers.map(user => (
              <tr key={user.id}>
                <td style={{ fontWeight: 500 }}>{user.email}</td>
                <td style={{ color: 'var(--text-secondary)' }}>{user.phone}</td>
                <td>{user.signup}</td>
                <td><span className={`custom-badge ${user.lastActive.includes('mins') || user.lastActive.includes('hr') ? 'success' : 'warning'}`}>{user.lastActive}</span></td>
                <td>{user.sessions}</td>
                <td>
                  <Link to={`/users/${user.id}`} className="btn btn-secondary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>View Details</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
