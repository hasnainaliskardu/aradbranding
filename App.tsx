import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './hooks/useTheme';
import { CurrencyProvider } from './hooks/useCurrency';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProductsPage from './pages/ProductsPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import Chatbot from './components/Chatbot';
import LiveAgent from './components/LiveAgent';
import BannerAd from './components/BannerAd';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const AD_MESSAGES = [
  "More updates and more features are coming soon. It's under manufacturing.",
  "It's in manufacturing and is being designed, with more updates to come."
];

function App() {
  const [isBannerVisible, setIsBannerVisible] = useState(false);
  const [bannerMessage, setBannerMessage] = useState(AD_MESSAGES[0]);
  const [isBannerPermanentlyClosed, setIsBannerPermanentlyClosed] = useState(false);
  const adTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (isBannerPermanentlyClosed) {
      return;
    }

    let messageIndex = 0;
    const intervalId = setInterval(() => {
      // Clear any existing timeout to prevent race conditions if the interval fires early
      if (adTimeoutRef.current) {
        clearTimeout(adTimeoutRef.current);
      }
      
      setBannerMessage(AD_MESSAGES[messageIndex % AD_MESSAGES.length]);
      setIsBannerVisible(true);
      messageIndex++;

      adTimeoutRef.current = window.setTimeout(() => {
        setIsBannerVisible(false);
      }, 3000); // Banner is visible for 3 seconds

    }, 6000); // A new banner appears every 6 seconds

    return () => {
      clearInterval(intervalId);
      if (adTimeoutRef.current) {
        clearTimeout(adTimeoutRef.current);
      }
    };
  }, [isBannerPermanentlyClosed]);

  const handleCloseBanner = () => {
    setIsBannerVisible(false);
    setIsBannerPermanentlyClosed(true); // User can close it for the session
    if (adTimeoutRef.current) {
      clearTimeout(adTimeoutRef.current);
    }
  };

  return (
    <ThemeProvider>
      <CurrencyProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen font-sans">
            <Header />
            <main className="flex-grow pt-20">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </main>
            <Footer />
            <Chatbot />
            <LiveAgent />
            <BannerAd 
              isVisible={isBannerVisible} 
              message={bannerMessage} 
              onClose={handleCloseBanner} 
            />
          </div>
        </HashRouter>
      </CurrencyProvider>
    </ThemeProvider>
  );
}

export default App;