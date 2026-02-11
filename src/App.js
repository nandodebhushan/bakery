import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TopStrip from './Components/TopStrip';
import HeaderBar from './Components/HeaderBar';
import FooterSection from './Components/FooterSection';

// Page components
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import ShopPage from './pages/ShopPage';
import CompanyPage from './pages/CompanyPage';
import TermsPage from './pages/TermsPage';
import LocateUsPage from './pages/LocateUsPage';

function App() {
  return (
    <Router>
      <TopStrip />
      <HeaderBar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/company" element={<CompanyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/locate" element={<LocateUsPage />} />
      </Routes>

      <FooterSection />
    </Router>
  );
}

export default App;
