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
import heroImage from '../assets/police_hero.png';
import caseFileImage from '../assets/case_file.png';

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
          <div className="hero-right-side" style={{ display: 'flex', flexDirection: 'column', gap: '30px', alignItems: 'center' }}>
            <div className="hero-illustration animate-fade-in" style={{ animationDelay: '0.1s' }}>
               <img src={heroImage} alt="Secure Community Shield" style={{ width: '100%', maxWidth: '450px', height: 'auto', borderRadius: '20px', boxShadow: '0 0 40px rgba(139, 92, 246, 0.3)' }} />
            </div>
            
            <div className="hero-features animate-fade-in" style={{ animationDelay: '0.2s', width: '100%', display: 'flex', flexDirection: 'row', gap: '16px', justifyContent: 'center' }}>
              <div className="feature-card" style={{ flex: '1', padding: '16px', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
                <div className="feature-icon-box" style={{ width: '40px', height: '40px' }}>
                  <Lock size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>Secure Reporting</h3>
                  <p style={{ fontSize: '0.8rem' }}>End-to-end encrypted.</p>
                </div>
              </div>
              
              <div className="feature-card" style={{ flex: '1', padding: '16px', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
                <div className="feature-icon-box" style={{ width: '40px', height: '40px', background: 'rgba(139, 92, 246, 0.1)', color: 'var(--accent-purple)' }}>
                  <Clock size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>Live Tracking</h3>
                  <p style={{ fontSize: '0.8rem' }}>Track progress anytime.</p>
                </div>
              </div>
              
              <div className="feature-card" style={{ flex: '1', padding: '16px', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
                <div className="feature-icon-box" style={{ width: '40px', height: '40px' }}>
                  <Zap size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1rem' }}>Fast Response</h3>
                  <p style={{ fontSize: '0.8rem' }}>Auto-routed to station.</p>
                </div>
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

      {/* Security Features Section */}
      <section className="security-section section-padding" style={{ position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'center' }}>
          <div className="security-image animate-fade-in" style={{ animationDelay: '0.1s' }}>
             <img src={caseFileImage} alt="Secure Case File" style={{ width: '100%', maxWidth: '500px', height: 'auto', borderRadius: '20px', boxShadow: '0 0 50px rgba(59, 130, 246, 0.2)' }} />
          </div>
          
          <div className="security-content animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <h2 className="section-title" style={{ marginBottom: '24px', textAlign: 'left' }}>
              Bank-Grade <span className="text-gradient">Security</span>
            </h2>
            <p className="hero-subtitle" style={{ marginBottom: '32px' }}>
              Your data's privacy is our highest priority. Every report submitted goes through multiple layers of encryption before it reaches the authorities.
            </p>
            
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={24} color="var(--accent-purple)" />
                <span style={{ fontSize: '1.1rem' }}>256-bit AES Encryption</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={24} color="var(--accent-purple)" />
                <span style={{ fontSize: '1.1rem' }}>Anonymous Reporting Options</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <CheckCircle2 size={24} color="var(--accent-purple)" />
                <span style={{ fontSize: '1.1rem' }}>Tamper-proof Digital Evidence</span>
              </li>
            </ul>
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
