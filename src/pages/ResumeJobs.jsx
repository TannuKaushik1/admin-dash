import React from 'react';
import { Search, Filter, FileText, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import '../styles/pages.css';

const mockJobs = [
  { id: 'JOB-9921', user: 'Alex', userId: 1, targetRole: 'Product Manager', status: 'Completed', time: '10 mins ago', duration: '32s' },
  { id: 'JOB-9922', user: 'Sarah J.', userId: 2, targetRole: 'Frontend Developer', status: 'Processing', time: 'Just now', duration: '-' },
  { id: 'JOB-9920', user: 'Emma W.', userId: 4, targetRole: 'Data Scientist', status: 'Failed', time: '1 hour ago', duration: '45s' },
  { id: 'JOB-9919', user: 'Mike T.', userId: 3, targetRole: 'Backend Engineer', status: 'Completed', time: '3 hours ago', duration: '28s' },
  { id: 'JOB-9918', user: 'D. Chen', userId: 5, targetRole: 'UX Designer', status: 'Completed', time: 'Yesterday', duration: '35s' },
];

export default function ResumeJobs() {
  return (
    <div className="page-container glass-panel" style={{ padding: '24px' }}>
      <div className="page-toolbar">
        <div className="search-bar" style={{ background: 'rgba(0,0,0,0.2)' }}>
          <Search size={18} className="search-icon" />
          <input type="text" placeholder="Search jobs by ID or User..." />
        </div>
        <div className="toolbar-actions">
          <button className="btn btn-secondary"><Filter size={18} /> Status: All</button>
        </div>
      </div>

      <div className="data-table-wrapper">
        <table className="data-table">
          <thead>
            <tr>
              <th>Job ID</th>
              <th>User</th>
              <th>Target Role</th>
              <th>Status</th>
              <th>Time</th>
              <th>Duration</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {mockJobs.map(job => (
              <tr key={job.id}>
                <td style={{ fontWeight: 500, color: 'var(--text-secondary)' }}><FileText size={14} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }}/>{job.id}</td>
                <td><Link to={`/users/${job.userId}`} style={{ color: 'var(--info)', textDecoration: 'none' }}>{job.user}</Link></td>
                <td>{job.targetRole}</td>
                <td>
                  <span className={`custom-badge ${job.status === 'Completed' ? 'success' : job.status === 'Failed' ? 'danger' : 'warning'}`}>
                    {job.status === 'Completed' && <CheckCircle size={10} style={{ marginRight: '4px', display: 'inline' }}/>}
                    {job.status === 'Failed' && <AlertCircle size={10} style={{ marginRight: '4px', display: 'inline' }}/>}
                    {job.status === 'Processing' && <Clock size={10} style={{ marginRight: '4px', display: 'inline' }}/>}
                    {job.status}
                  </span>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{job.time}</td>
                <td style={{ color: 'var(--text-muted)' }}>{job.duration}</td>
                <td>
                  <button className="btn btn-secondary" style={{ padding: '4px 10px', fontSize: '0.8rem' }}>View Output</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
