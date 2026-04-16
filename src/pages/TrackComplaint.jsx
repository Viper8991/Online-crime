import React, { useState } from 'react';
import { Search, Loader2, MapPin, ShieldAlert, Calendar, CheckSquare } from 'lucide-react';

const TrackComplaint = () => {
  const [complaintId, setComplaintId] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState(null);

  // Auto-fill from URL if present
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id) {
      setComplaintId(id);
      performTrack(id);
    }
  }, []);

  const performTrack = (id) => {
    setIsSearching(true);
    
    // Simulate API call delay
    setTimeout(() => {
      // Check localStorage first
      const savedComplaints = JSON.parse(localStorage.getItem('safeguard_complaints') || '[]');
      const found = savedComplaints.find(c => c.id.toUpperCase() === id.toUpperCase());

      if (found) {
        setResult({
          id: found.id,
          type: found.crimeType,
          location: found.location,
          station: 'Metropolitan Police Station - West', // Mock station
          date: found.dateReported,
          status: found.status || 'Pending'
        });
      } else {
        // Fallback to mock for testing
        setResult({
          id: id.toUpperCase(),
          type: 'Cyber Crime',
          location: 'Downtown District 4',
          station: 'Metropolitan Police Station - West',
          date: '2026-03-12',
          status: 'Under Investigation'
        });
      }
      setIsSearching(false);
    }, 1000);
  };

  const handleTrack = (e) => {
    e.preventDefault();
    if (!complaintId) return;
    performTrack(complaintId);
  };

  return (
    <div className="container section-padding animate-fade-in">
      <div className="text-center" style={{ marginBottom: '60px' }}>
        <h1 className="section-title">Track <span className="text-gradient">Complaint</span></h1>
        <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Enter your unique complaint ID to track the real-time status of your report and investigation progress.
        </p>
      </div>

      <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '40px' }}>
        <form onSubmit={handleTrack}>
          <div className="form-group">
            <label>Complaint ID</label>
            <div style={{ position: 'relative' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Enter Complaint ID (e.g. SO-123456789)"
                value={complaintId}
                onChange={(e) => setComplaintId(e.target.value)}
                required
                style={{ paddingRight: '120px' }}
              />
              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={isSearching}
                style={{ position: 'absolute', right: '4px', top: '4px', bottom: '4px', padding: '0 20px' }}
              >
                {isSearching ? <Loader2 className="animate-spin" size={20} /> : 'Track Status'}
              </button>
            </div>
          </div>
        </form>

        {result && (
          <div className="animate-fade-in" style={{ marginTop: '40px' }}>
            <div className="status-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem' }}>Case Details</h3>
              <span className="status-badge" style={{ 
                background: result.status === 'Resolved' ? 'rgba(34, 197, 94, 0.2)' : 'rgba(59, 130, 246, 0.2)', 
                color: result.status === 'Resolved' ? '#4ade80' : 'var(--accent-blue)', 
                padding: '4px 12px', 
                borderRadius: '20px', 
                fontSize: '0.85rem',
                fontWeight: '600',
                border: `1px solid ${result.status === 'Resolved' ? '#4ade80' : 'var(--accent-blue)'}`
              }}>
                {result.status}
              </span>
            </div>

            <div style={{ display: 'grid', gap: '16px' }}>
              <div className="result-item" style={{ display: 'flex', gap: '16px', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px' }}>
                <div className="icon-box blue" style={{ width: '40px', height: '40px' }}><ShieldAlert size={20} /></div>
                <div>
                  <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block' }}>Complaint ID</span>
                  <strong>{result.id}</strong>
                </div>
              </div>

              <div className="result-item" style={{ display: 'flex', gap: '16px', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px' }}>
                <div className="icon-box purple" style={{ width: '40px', height: '40px' }}><CheckSquare size={20} /></div>
                <div>
                  <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block' }}>Crime Type</span>
                  <strong>{result.type}</strong>
                </div>
              </div>

              <div className="result-item" style={{ display: 'flex', gap: '16px', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px' }}>
                <div className="icon-box blue" style={{ width: '40px', height: '40px' }}><MapPin size={20} /></div>
                <div>
                  <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block' }}>Location / Assigned Station</span>
                  <strong>{result.location}</strong>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{result.station}</p>
                </div>
              </div>

              <div className="result-item" style={{ display: 'flex', gap: '16px', padding: '16px', background: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px' }}>
                <div className="icon-box purple" style={{ width: '40px', height: '40px' }}><Calendar size={20} /></div>
                <div>
                  <span className="text-secondary" style={{ fontSize: '0.8rem', display: 'block' }}>Reported Date</span>
                  <strong>{result.date}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TrackComplaint;
