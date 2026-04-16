import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Shield, LayoutDashboard, FileText, CheckCircle, AlertCircle, Search, Filter, X } from 'lucide-react';

const PolicePortal = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [officerId, setOfficerId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [complaints, setComplaints] = useState([]);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    if (isLoggedIn) {
      // Load complaints from localStorage
      const savedComplaints = JSON.parse(localStorage.getItem('safeguard_complaints') || '[]');
      
      // Default mock data
      const defaultComplaints = [
        { id: 'SO-4592011', fullName: 'Jane Marshall', email: 'jane@example.com', phoneNumber: '+1 555-0123', crimeType: 'Property Theft', description: 'Stolen laptop from downtown cafe during lunch.', status: 'Pending' },
        { id: 'SO-4592012', fullName: 'Mike Ross', email: 'mike@example.com', phoneNumber: '+1 555-0124', crimeType: 'Assault', description: 'Unprovoked physical assault near Central Park entrance.', status: 'Pending' },
        { id: 'SO-4592013', fullName: 'Sarah Specter', email: 'sarah@example.com', phoneNumber: '+1 555-0125', crimeType: 'Financial Fraud', description: 'Unauthorized transaction of $2000 from savings account.', status: 'Pending' }
      ];

      setComplaints([...savedComplaints, ...defaultComplaints]);
    }
  }, [isLoggedIn]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (officerId === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Invalid Officer ID or Password');
    }
  };

  const handleStatusChange = (id, newStatus) => {
    // Update local storage
    const savedComplaints = JSON.parse(localStorage.getItem('safeguard_complaints') || '[]');
    const updatedStorage = savedComplaints.map(c => c.id === id ? { ...c, status: newStatus } : c);
    localStorage.setItem('safeguard_complaints', JSON.stringify(updatedStorage));
    
    // Update local state
    setComplaints(prev => prev.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  // Mock data for charts
  const categoryData = [
    { name: 'Theft', value: 400 },
    { name: 'Assault', value: 300 },
    { name: 'Cyber', value: 300 },
    { name: 'Fraud', value: 200 },
    { name: 'Other', value: 100 },
  ];

  const trendData = [
    { name: 'Jan', reports: 65, solved: 40 },
    { name: 'Feb', reports: 59, solved: 45 },
    { name: 'Mar', reports: 80, solved: 55 },
    { name: 'Apr', reports: 81, solved: 60 },
    { name: 'May', reports: 56, solved: 50 },
    { name: 'Jun', reports: 40, solved: 35 },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#6366f1', '#a855f7', '#d946ef'];

  if (!isLoggedIn) {
    return (
      <div className="container section-padding animate-fade-in" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
        <div className="glass-card" style={{ maxWidth: '400px', width: '100%', padding: '48px' }}>
          <div className="text-center" style={{ marginBottom: '32px' }}>
            <div className="icon-box blue" style={{ margin: '0 auto 20px', width: '64px', height: '64px' }}>
              <Shield size={32} />
            </div>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>Police Portal Login</h2>
            <p className="text-secondary">Authorized Personnel Only</p>
          </div>
          
          {error && (
            <div style={{ 
              background: 'rgba(239, 68, 68, 0.1)', 
              color: '#ef4444', 
              padding: '12px', 
              borderRadius: '8px', 
              marginBottom: '20px',
              fontSize: '0.9rem',
              textAlign: 'center',
              border: '1px solid rgba(239, 68, 68, 0.2)'
            }}>
              <AlertCircle size={16} style={{ verticalAlign: 'middle', marginRight: '8px' }} />
              {error}
            </div>
          )}

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label>Officer ID</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter ID" 
                value={officerId}
                onChange={(e) => setOfficerId(e.target.value)}
                required 
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '16px', padding: '14px' }}>
              Access Dashboard
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h1 className="section-title" style={{ marginBottom: '8px' }}>Police <span className="text-gradient">Portal</span></h1>
          <p className="text-secondary">Official Hub for Case Management & Analytics</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} className="text-secondary" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
            <input type="text" className="form-input" placeholder="Quick search cases..." style={{ paddingLeft: '40px', fontSize: '0.9rem' }} />
          </div>
          <button className="btn btn-outline" style={{ display: 'flex', gap: '8px' }} onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </div>
      </div>

      {/* Stats Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-card" style={{ padding: '24px', borderLeft: '4px solid #3b82f6' }}>
          <span className="text-secondary" style={{ fontSize: '0.85rem' }}>New Complaints</span>
          <h2 style={{ marginTop: '4px' }}>{complaints.filter(c => c.status === 'Pending').length.toString().padStart(2, '0')}</h2>
        </div>
        <div className="glass-card" style={{ padding: '24px', borderLeft: '4px solid #8b5cf6' }}>
          <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Assigned Cases</span>
          <h2 style={{ marginTop: '4px' }}>{complaints.filter(c => c.status === 'In Progress').length.toString().padStart(2, '0')}</h2>
        </div>
        <div className="glass-card" style={{ padding: '24px', borderLeft: '4px solid #22c55e' }}>
          <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Resolved Cases</span>
          <h2 style={{ marginTop: '4px' }}>{complaints.filter(c => c.status === 'Resolved').length.toString().padStart(2, '0')}</h2>
        </div>
        <div className="glass-card" style={{ padding: '24px', borderLeft: '4px solid #ef4444' }}>
          <span className="text-secondary" style={{ fontSize: '0.85rem' }}>Critical Issues</span>
          <h2 style={{ marginTop: '4px' }}>00</h2>
        </div>
      </div>

      {/* Charts Section */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', marginBottom: '40px' }}>
        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>Monthly Complaint Trends</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="name" stroke="var(--text-secondary)" fontSize={12} />
                <YAxis stroke="var(--text-secondary)" fontSize={12} />
                <Tooltip 
                  contentStyle={{ background: '#161b33', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                />
                <Area type="monotone" dataKey="reports" stroke="#3b82f6" fillOpacity={1} fill="url(#colorReports)" />
                <Area type="monotone" dataKey="solved" stroke="#8b5cf6" fillOpacity={0} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card" style={{ padding: '32px' }}>
          <h3 style={{ marginBottom: '24px', fontSize: '1.1rem' }}>Crime Reports by Category</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ background: '#161b33', border: '1px solid var(--glass-border)', borderRadius: '8px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Case Management Table */}
      <div className="glass-card" style={{ padding: '32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h3 style={{ fontSize: '1.1rem' }}>Incoming Complaints</h3>
          <button className="btn btn-outline" style={{ fontSize: '0.85rem' }}><Filter size={16} style={{ marginRight: '8px' }} /> Filter</button>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                <th style={{ padding: '16px', color: 'var(--text-secondary)' }}>ID</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)' }}>Complainant Details</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)' }}>Category</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)' }}>Status</th>
                <th style={{ padding: '16px', color: 'var(--text-secondary)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((complaint) => (
                <tr key={complaint.id} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                  <td style={{ padding: '16px' }}><strong>{complaint.id}</strong></td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontWeight: '600', color: 'white' }}>{complaint.fullName}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{complaint.email}</span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{complaint.phoneNumber}</span>
                      <div style={{ 
                        marginTop: '8px', 
                        fontSize: '0.85rem', 
                        color: '#d1d5db', 
                        fontStyle: 'italic',
                        background: 'rgba(255,255,255,0.03)',
                        padding: '8px',
                        borderRadius: '6px',
                        borderLeft: '2px solid #3b82f6'
                      }}>
                        "{complaint.description}"
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: '16px' }}>{complaint.crimeType}</td>
                  <td style={{ padding: '16px' }}>
                    <span style={{ 
                      background: complaint.status === 'Resolved' ? 'rgba(34, 197, 94, 0.1)' : 
                                 complaint.status === 'In Progress' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                      color: complaint.status === 'Resolved' ? '#22c55e' : 
                             complaint.status === 'In Progress' ? '#f59e0b' : '#ef4444', 
                      padding: '4px 10px', 
                      borderRadius: '4px', 
                      fontSize: '0.8rem' 
                    }}>
                      {complaint.status || 'Unassigned'}
                    </span>
                  </td>
                  <td style={{ padding: '16px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {complaint.status === 'Pending' && (
                        <>
                          <button onClick={() => handleStatusChange(complaint.id, 'In Progress')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Accept</button>
                          <button onClick={() => handleStatusChange(complaint.id, 'Declined')} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem', color: '#ef4444', borderColor: 'rgba(239, 68, 68, 0.5)' }}>Decline</button>
                        </>
                      )}
                      {complaint.status === 'In Progress' && (
                        <button onClick={() => handleStatusChange(complaint.id, 'Resolved')} className="btn btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem', background: '#22c55e' }}>Mark Resolved</button>
                      )}
                      <button onClick={() => setSelectedCase(complaint)} className="btn btn-outline" style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Details</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Details Modal */}
      {selectedCase && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(2, 6, 23, 0.8)',
          backdropFilter: 'blur(8px)',
          WebkitBackdropFilter: 'blur(8px)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px'
        }}>
          <div className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: '700px', padding: '32px', position: 'relative' }}>
            <button 
              onClick={() => setSelectedCase(null)} 
              style={{ position: 'absolute', top: '24px', right: '24px', background: 'transparent', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            <h2 style={{ marginBottom: '8px', fontSize: '1.5rem' }}>Case Details</h2>
            <p className="text-secondary" style={{ marginBottom: '32px' }}>Complaint ID: <strong>{selectedCase.id}</strong></p>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Complainant Name</p>
                <p style={{ fontWeight: '600' }}>{selectedCase.fullName}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Contact Details</p>
                <p style={{ fontWeight: '500' }}>{selectedCase.email}</p>
                <p style={{ fontWeight: '500' }}>{selectedCase.phoneNumber}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Crime Category</p>
                <p style={{ fontWeight: '500' }}>{selectedCase.crimeType}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Incident Location</p>
                <p style={{ fontWeight: '500' }}>{selectedCase.location || 'N/A'}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Date/Time Reported</p>
                <p style={{ fontWeight: '500' }}>{selectedCase.dateReported ? new Date(selectedCase.dateReported).toLocaleDateString() : 'N/A'}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>Current Status</p>
                <span style={{ 
                      background: selectedCase.status === 'Resolved' ? 'rgba(34, 197, 94, 0.1)' : 
                                 selectedCase.status === 'In Progress' ? 'rgba(245, 158, 11, 0.1)' : 'rgba(239, 68, 68, 0.1)', 
                      color: selectedCase.status === 'Resolved' ? '#22c55e' : 
                             selectedCase.status === 'In Progress' ? '#f59e0b' : '#ef4444', 
                      padding: '4px 10px', 
                      borderRadius: '4px', 
                      fontSize: '0.85rem',
                      fontWeight: '600'
                    }}>
                      {selectedCase.status || 'Unassigned'}
                    </span>
              </div>
            </div>
            
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>Detailed Description</p>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)', lineHeight: '1.6', color: '#e5e7eb' }}>
                {selectedCase.description}
              </div>
            </div>
            
            <div style={{ marginTop: '32px', display: 'flex', gap: '16px', justifyContent: 'flex-end', borderTop: '1px solid var(--glass-border)', paddingTop: '24px' }}>
              <button onClick={() => setSelectedCase(null)} className="btn btn-outline">Close View</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PolicePortal;
