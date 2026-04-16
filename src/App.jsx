import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ReportCrime from './pages/ReportCrime';
import TrackComplaint from './pages/TrackComplaint';
import CitizenDashboard from './pages/CitizenDashboard';
import PolicePortal from './pages/PolicePortal';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/report" element={<ReportCrime />} />
          <Route path="/track" element={<TrackComplaint />} />
          <Route path="/dashboard" element={<CitizenDashboard />} />
          <Route path="/portal" element={<PolicePortal />} />
          <Route path="/login" element={<div className="container section-padding text-center"><h1>Citizen Login Page</h1><p className="text-secondary">Authentication system placeholder</p></div>} />
          <Route path="/register" element={<div className="container section-padding text-center"><h1>Citizen Registration Page</h1><p className="text-secondary">Authentication system placeholder</p></div>} />
          <Route path="/about" element={<div className="container section-padding text-center"><h1>About SafeguardOnline</h1><p className="text-secondary">Our mission is to ensure public safety through technology.</p></div>} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
