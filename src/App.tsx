import { useState, useEffect } from "react";
import { CorporatePage } from "./pages/CorporatePage";
import { AboutPage } from "./pages/AboutPage";
import { BlogPage } from "./pages/BlogPage";
import { FAQPage } from "./pages/FAQPage";
import { CareersPage } from "./pages/CareersPage";
import { ContactPage } from "./pages/ContactPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact'>('home');

  const handleNavigate = (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => {
    setCurrentPage(page);
  };

  // Render the appropriate page based on currentPage
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <CorporatePage currentPage={currentPage} onNavigate={handleNavigate} />;
      case 'about':
        return <AboutPage currentPage={currentPage} onNavigate={handleNavigate} />;
      case 'blog':
        return <BlogPage currentPage={currentPage} onNavigate={handleNavigate} />;
      case 'faq':
        return <FAQPage currentPage={currentPage} onNavigate={handleNavigate} />;
      case 'careers':
        return <CareersPage currentPage={currentPage} onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage currentPage={currentPage} onNavigate={handleNavigate} />;
      default:
        return <CorporatePage currentPage={currentPage} onNavigate={handleNavigate} />;
    }
  };

  return renderPage();
}