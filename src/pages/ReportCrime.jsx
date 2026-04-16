import React, { useState } from 'react';
import { Send, CheckCircle, Upload, AlertCircle } from 'lucide-react';

const ReportCrime = () => {
  const [submitted, setSubmitted] = useState(false);
  const [complaintId, setComplaintId] = useState('');
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    email: '',
    crimeType: '',
    location: '',
    incidentDate: '',
    description: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newId = 'SO-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Create new complaint object
    const newComplaint = {
      id: newId,
      ...formData,
      status: 'Pending',
      dateReported: new Date().toISOString().split('T')[0],
      timestamp: new Date().getTime()
    };

    // Save to localStorage
    const existingComplaints = JSON.parse(localStorage.getItem('safeguard_complaints') || '[]');
    const updatedComplaints = [newComplaint, ...existingComplaints];
    localStorage.setItem('safeguard_complaints', JSON.stringify(updatedComplaints));

    setComplaintId(newId);
    setSubmitted(true);
    window.scrollTo(0, 0);
    
    // Reset form after submission
    setFormData({
      fullName: '',
      phoneNumber: '',
      email: '',
      crimeType: '',
      location: '',
      incidentDate: '',
      description: ''
    });
    setFiles([]);
  };

  if (submitted) {
    return (
      <div className="container section-padding animate-fade-in">
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto', padding: '60px', textAlign: 'center' }}>
          <CheckCircle size={80} className="text-gradient" style={{ marginBottom: '24px' }} />
          <h2 style={{ marginBottom: '16px' }}>Report Registered Successfully</h2>
          <p className="text-secondary" style={{ marginBottom: '32px' }}>
            Your complaint has been successfully registered. Please save your Complaint ID for future tracking.
          </p>
          <div className="glass-card" style={{ padding: '20px', background: 'rgba(59, 130, 246, 0.1)', border: '1px dashed #3b82f6' }}>
            <span style={{ fontSize: '0.9rem', color: '#3b82f6', display: 'block', marginBottom: '4px' }}>YOUR COMPLAINT ID</span>
            <code style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>{complaintId}</code>
          </div>
          <button onClick={() => setSubmitted(false)} className="btn btn-primary" style={{ marginTop: '40px' }}>
            File Another Report
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container section-padding animate-fade-in">
      <div className="report-header text-center" style={{ marginBottom: '60px' }}>
        <h1 className="section-title">Report a <span className="text-gradient">Crime</span></h1>
        <p className="text-secondary" style={{ maxWidth: '600px', margin: '0 auto' }}>
          Please provide accurate details about the incident. All information provided is encrypted and handled with strict confidentiality.
        </p>
      </div>

      <div className="glass-card" style={{ maxWidth: '800px', margin: '0 auto', padding: '48px' }}>
        <form onSubmit={handleSubmit} className="report-form">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input 
                type="text" 
                name="fullName"
                className="form-input" 
                placeholder="Enter your full name" 
                value={formData.fullName}
                onChange={handleChange}
                required 
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input 
                type="tel" 
                name="phoneNumber"
                className="form-input" 
                placeholder="+1 (555) 000-0000" 
                value={formData.phoneNumber}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              className="form-input" 
              placeholder="email@example.com" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div className="form-group">
              <label>Crime Type</label>
              <select 
                name="crimeType"
                className="form-input" 
                value={formData.crimeType}
                onChange={handleChange}
                required
              >
                <option value="">Select Crime Type</option>
                <option value="Theft">Theft / Larceny</option>
                <option value="Assault">Assault</option>
                <option value="Cyber Crime">Cyber Crime</option>
                <option value="Fraud">Fraud / Financial Crime</option>
                <option value="Harassment">Harassment</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Incident Location</label>
              <input 
                type="text" 
                name="location"
                className="form-input" 
                placeholder="Area, Landmark, City" 
                value={formData.location}
                onChange={handleChange}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label>Date and Time of Incident</label>
            <input 
              type="datetime-local" 
              name="incidentDate"
              className="form-input" 
              value={formData.incidentDate}
              onChange={handleChange}
              required 
            />
          </div>

          <div className="form-group">
            <label>Description of Incident</label>
            <textarea 
              name="description"
              className="form-input" 
              rows="5" 
              placeholder="Please describe the incident in detail..." 
              style={{ resize: 'vertical' }} 
              value={formData.description}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Upload Evidence (Images or Video)</label>
            <label className="upload-box" style={{ 
              display: 'block',
              border: '2px dashed var(--glass-border)', 
              borderRadius: '8px', 
              padding: '32px', 
              textAlign: 'center',
              cursor: 'pointer'
            }}>
              <Upload size={32} className="text-secondary" style={{ marginBottom: '12px' }} />
              {files.length > 0 ? (
                <div style={{ color: 'var(--accent-blue)' }}>
                  <p style={{ fontWeight: 'bold' }}>{files.length} file(s) selected:</p>
                  <ul style={{ listStyleType: 'none', padding: 0, marginTop: '8px' }}>
                    {files.map((file, idx) => (
                      <li key={idx} style={{ fontSize: '0.85rem' }}>{file.name}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="text-secondary">Click or drag files to upload documents, photos or videos</p>
              )}
              <input type="file" multiple style={{ display: 'none' }} onChange={handleFileChange} />
            </label>
          </div>

          <div style={{ marginTop: '40px' }}>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '16px' }}>
              Submit Complaint <Send size={18} style={{ marginLeft: '8px' }} />
            </button>
          </div>
        </form>
      </div>

      <div style={{ maxWidth: '800px', margin: '32px auto', display: 'flex', gap: '12px', alignItems: 'center' }} className="text-secondary">
        <AlertCircle size={20} />
        <p style={{ fontSize: '0.9rem' }}>By submitting this report, you confirm that the information provided is true and accurate to the best of your knowledge.</p>
      </div>
    </div>
  );
};

export default ReportCrime;
