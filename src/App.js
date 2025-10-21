import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Roadmap from './pages/Roadmap';
import WhoAmI from './pages/WhoAmI';
import Support from './pages/Support';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col scanlines">
        <Header />
        <main className="flex-grow relative">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/roadmap" element={<Roadmap />} />
              <Route path="/who-am-i" element={<WhoAmI />} />
              <Route path="/support" element={<Support />} />
            </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
