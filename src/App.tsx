import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import TutorChat from './components/TutorChat';
import ParentHelpCenter from './components/ParentHelpCenter';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import ParentPortal from './components/ParentPortal';
import ElevenPlus from './components/ElevenPlus';
import GCSEMastery from './components/GCSEMastery';
import Registry from './components/Registry';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={
              <>
                <Home />
                <ParentHelpCenter />
              </>
            } />
            <Route path="/tutor" element={<TutorChat />} />
            <Route path="/portal" element={<ParentPortal />} />
            <Route path="/programs/11-plus" element={<ElevenPlus />} />
            <Route path="/programs/gcse" element={<GCSEMastery />} />
            <Route path="/registry" element={<Registry />} />
          </Routes>
        </div>
        <Footer />
        <ChatWidget />
      </div>
    </Router>
  );
}
