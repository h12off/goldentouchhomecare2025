import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import SignUpPage from './pages/SignUpPage';
import ViewPlansPage from './pages/ViewPlansPage';
import TermsPage from './pages/TermsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Home);
  const [bookingInfo, setBookingInfo] = useState<{ service: string } | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavigation = useCallback((page: Page) => {
    if (page !== Page.Contact) {
      setBookingInfo(null);
    }
    setCurrentPage(page);
    setIsMenuOpen(false); // Close menu on navigation
    window.scrollTo(0, 0);
  }, []);

  const handleBookService = useCallback((serviceTitle: string) => {
    setBookingInfo({ service: serviceTitle });
    setCurrentPage(Page.Contact);
    setIsMenuOpen(false); // Close menu on navigation
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Home:
        return <HomePage onNavigate={handleNavigation} onBookService={handleBookService} />;
      case Page.About:
        return <AboutPage />;
      case Page.Services:
        return <ServicesPage onBookService={handleBookService} />;
      case Page.Pricing:
        return <PricingPage onNavigate={handleNavigation} />;
      case Page.Contact:
        return <ContactPage bookingInfo={bookingInfo} />;
      case Page.SignUp:
        return <SignUpPage onNavigate={handleNavigation} />;
      case Page.ViewPlans:
        return <ViewPlansPage onNavigate={handleNavigation} />;
      case Page.Terms:
        return <TermsPage />;
      case Page.Privacy:
        return <PrivacyPolicyPage />;
      default:
        return <HomePage onNavigate={handleNavigation} onBookService={handleBookService} />;
    }
  };

  return (
    <div className="relative flex size-full min-h-screen flex-col bg-white group/design-root overflow-x-hidden" style={{ fontFamily: 'Manrope, "Noto Sans", sans-serif' }}>
      <div className="layout-container flex h-full grow flex-col">
        <Header 
          onNavigate={handleNavigation} 
          currentPage={currentPage} 
          isMenuOpen={isMenuOpen}
          setIsMenuOpen={setIsMenuOpen}
        />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={handleNavigation} />
      </div>
    </div>
  );
};

export default App;