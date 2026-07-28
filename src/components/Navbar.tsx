import { useState, useEffect } from 'react';
import { Coffee, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Menu', href: '#menu' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-amber-950/95 backdrop-blur-sm text-amber-50 shadow-lg py-4' : 'bg-transparent text-amber-950 py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="flex items-center gap-2 font-bold text-2xl tracking-tight">
          <Coffee className="w-8 h-8" />
          <span>Artisan Brew</span>
        </a>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="font-medium hover:text-amber-500 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-amber-950 text-amber-50 shadow-xl py-4 flex flex-col items-center gap-4 border-t border-amber-900">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="font-medium text-lg w-full text-center py-2 hover:bg-amber-900 transition-colors">
              {link.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
