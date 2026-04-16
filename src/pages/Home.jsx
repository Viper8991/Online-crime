import React from 'react';
import { 
  Shield, 
  Search, 
  ArrowRight, 
  Lock, 
  Clock, 
  Zap,
  CheckCircle2,
  FileText,
  UserCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="glow-left"></div>
        <div className="glow-right"></div>
        
        <div className="container hero-grid">
          <div className="hero-content animate-fade-in">
            <h1 className="hero-title">
              Secure Our Community With <span className="text-gradient">Transparency</span>
            </h1>
            <p className="hero-subtitle">
              A fast and secure platform for citizens to report crimes online and track investigation progress.
            </p>
            <div className="hero-actions">
              <Link to="/report" className="btn btn-primary">
                Report Crime <ArrowRight size={20} style={{ marginLeft: '8px' }} />
              </Link>
              <Link to="/track" className="btn btn-outline">
                Track Complaint
              </Link>
            </div>
          </div>
          
          <div className="hero-features animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="feature-card">
              <div className="feature-icon-box">
                <Lock size={28} />
              </div>
              <div>
                <h3>Secure Reporting</h3>
                <p>End-to-end encrypted complaint submission.</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-box" style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-purple)' }}>
                <Clock size={28} />
              </div>
              <div>
                <h3>Real-time Tracking</h3>
                <p>Track investigation progress anytime.</p>
              </div>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon-box">
                <Zap size={28} />
              </div>
              <div>
                <h3>Fast Police Response</h3>
                <p>Automatically routed to the nearest station.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works section-padding">
        <div className="glow-left"></div>
        <div className="glow-right"></div>
        
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <div className="steps-grid">
            <div className="step-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <div className="step-badge">1</div>
              <div className="step-content">
                <div className="step-icon-wrapper">
                  <FileText size={32} />
                </div>
                <h3>Submit Report</h3>
                <p>Citizens fill out an online crime report form with all necessary details and evidence.</p>
              </div>
            </div>
            
            <div className="step-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="step-badge">2</div>
              <div className="step-content">
                <div className="step-icon-wrapper" style={{ background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-purple)' }}>
                  <Shield size={32} />
                </div>
                <h3>Police Review</h3>
                <p>Police officers review and verify submitted reports to initiate investigation procedures.</p>
              </div>
            </div>
            
            <div className="step-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="step-badge">3</div>
              <div className="step-content">
                <div className="step-icon-wrapper">
                  <CheckCircle2 size={32} />
                </div>
                <h3>Case Tracking</h3>
                <p>Citizens receive real-time updates and track investigation status through their dashboard.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section section-padding">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card animate-fade-in" style={{ animationDelay: '0.1s' }}>
              <span className="stat-value text-gradient">12.5k+</span>
              <span className="stat-label">Reports Filed</span>
            </div>
            <div className="stat-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <span className="stat-value text-gradient">88%</span>
              <span className="stat-label">Resolution Rate</span>
            </div>
            <div className="stat-card animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <span className="stat-value text-gradient">24/7</span>
              <span className="stat-label">Active Monitoring</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
