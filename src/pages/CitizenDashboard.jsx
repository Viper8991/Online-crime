import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Clock, 
  CheckCircle, 
  BarChart3, 
  Plus,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const CitizenDashboard = () => {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    // Load complaints from localStorage
    const savedComplaints = JSON.parse(localStorage.getItem('safeguard_complaints') || '[]');
    
    // Default mock data if empty
    const defaultComplaints = [
      { id: 'SO-8B9CAD0E1', crimeType: 'Theft', dateReported: '2026-03-10', status: 'Resolved', location: 'Commercial Street' },
      { id: 'SO-1A2F082D7', crimeType: 'Cyber Crime', dateReported: '2026-03-12', status: 'In Progress', location: 'Online' },
      { id: 'SO-F81D4FAE7', crimeType: 'Harassment', dateReported: '2026-03-14', status: 'Pending', location: 'District Park' },
    ];

    // Merge saved ones with defaults (if any)
    setComplaints([...savedComplaints, ...defaultComplaints]);
  }, []);

  // Calculate dynamic stats
  const totalReports = complaints.length;
  const activeCases = complaints.filter(c => c.status !== 'Resolved').length;
  const resolvedCases = complaints.filter(c => c.status === 'Resolved').length;

  const stats = [
    { label: 'Total Complaints', value: totalReports.toString().padStart(2, '0'), icon: <FileText size={20} />, color: 'blue' },
    { label: 'Active Investigations', value: activeCases.toString().padStart(2, '0'), icon: <Clock size={20} />, color: 'purple' },
    { label: 'Resolved Cases', value: resolvedCases.toString().padStart(2, '0'), icon: <CheckCircle size={20} />, color: 'blue' },
  ];

  return (
    <div className="container section-padding animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '40px' }}>
        <div>
          <h1 className="section-title" style={{ marginBottom: '8px' }}>Citizen <span className="text-gradient">Dashboard</span></h1>
          <p className="text-secondary">Welcome back, John Doe. Here is your reporting overview.</p>
        </div>
        <Link to="/report" className="btn btn-primary">
          <Plus size={18} style={{ marginRight: '8px' }} /> File New Report
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px', marginBottom: '48px' }}>
        {stats.map((stat, index) => (
          <div key={index} className="glass-card" style={{ padding: '32px' }}>
            <div className={`icon-box ${stat.color}`} style={{ width: '48px', height: '48px', marginBottom: '20px' }}>
              {stat.icon}
            </div>
            <span className="text-secondary" style={{ fontSize: '0.9rem', fontWeight: '500' }}>{stat.label}</span>
            <h2 style={{ fontSize: '2.5rem', marginTop: '8px' }}>{stat.value}</h2>
          </div>
        ))}
      </div>

      <div className="glass-card" style={{ padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h3 style={{ fontSize: '1.25rem' }}>Recent Complaints</h3>
          <button className="btn btn-outline" style={{ fontSize: '0.8rem', padding: '6px 16px' }}>View All</button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)' }}>
                <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: '500' }}>Complaint ID</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: '500' }}>Type</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: '500' }}>Date</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: '500' }}>Location</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)', fontWeight: '500' }}>Status</th>
                <th style={{ padding: '16px' }}></th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((item, index) => (
                <tr key={index} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'var(--transition)' }} className="table-row-hover">
                  <td style={{ padding: '20px 16px', fontWeight: 'bold' }}>{item.id}</td>
                  <td style={{ padding: '20px 16px' }}>{item.crimeType}</td>
                  <td style={{ padding: '20px 16px' }}>{item.dateReported}</td>
                  <td style={{ padding: '20px 16px' }}>{item.location}</td>
                  <td style={{ padding: '20px 16px' }}>
                    <span style={{ 
                      padding: '4px 12px', 
                      borderRadius: '20px', 
                      fontSize: '0.8rem', 
                      fontWeight: '600',
                      background: item.status === 'Resolved' ? 'rgba(34, 197, 94, 0.15)' : 
                                 item.status === 'In Progress' ? 'rgba(245, 158, 11, 0.15)' : 'rgba(59, 130, 246, 0.15)',
                      color: item.status === 'Resolved' ? '#4ade80' : 
                             item.status === 'In Progress' ? '#f59e0b' : 'var(--accent-blue)',
                      border: `1px solid ${item.status === 'Resolved' ? 'rgba(34, 197, 94, 0.3)' : 
                                          item.status === 'In Progress' ? 'rgba(245, 158, 11, 0.3)' : 'rgba(59, 130, 246, 0.3)'}`
                    }}>
                      {item.status}
                    </span>
                  </td>
                  <td style={{ padding: '20px 16px', textAlign: 'right' }}>
                    <Link to={`/track?id=${item.id}`} className="text-secondary hover-blue">
                      <ChevronRight size={18} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
