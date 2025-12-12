import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Início' },
    { id: 'about', label: 'Sobre Nós' },
    { id: 'blog', label: 'Blog' },
    { id: 'faq', label: 'FAQ' },
    { id: 'careers', label: 'Carreiras' },
    { id: 'contact', label: 'Contacto' },
  ];

  const handleNavigation = (page: 'home' | 'about' | 'blog' | 'faq' | 'careers' | 'contact') => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-950 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavigation('home')}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#0E9CD0' }}>
              <span className="text-white text-xl">B</span>
            </div>
            <span className="text-2xl" style={{ color: '#011F3D' }}>baise</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id as any)}
                className={`transition-colors ${
                  currentPage === item.id
                    ? 'text-[#0E9CD0]'
                    : 'text-gray-700 dark:text-gray-300 hover:text-[#0E9CD0]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* CTA Button */}
          <button
            onClick={() => handleNavigation('contact')}
            className="hidden md:block px-6 py-2 rounded-lg text-white transition-all hover:shadow-lg"
            style={{ backgroundColor: '#0E9CD0' }}
          >
            Começar Agora
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 dark:text-gray-300"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-800">
            <nav className="flex flex-col gap-4">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavigation(item.id as any)}
                  className={`text-left px-4 py-2 rounded-lg transition-colors ${
                    currentPage === item.id
                      ? 'bg-[#0E9CD0]/10 text-[#0E9CD0]'
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => handleNavigation('contact')}
                className="mx-4 px-6 py-2 rounded-lg text-white transition-all"
                style={{ backgroundColor: '#0E9CD0' }}
              >
                Começar Agora
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
