import { Header } from '../components/corporate/Header';
import { Hero } from '../components/corporate/Hero';
import { About } from '../components/corporate/About';
import { Services } from '../components/corporate/Services';
import { Testimonials } from '../components/corporate/Testimonials';
import { News } from '../components/corporate/News';
import { Footer } from '../components/corporate/Footer';

interface CorporatePageProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function CorporatePage({ currentPage, onNavigate }: CorporatePageProps) {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Header currentPage={currentPage} onNavigate={onNavigate} />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Testimonials />
        <News />
      </main>

      <Footer />
    </div>
  );
}
