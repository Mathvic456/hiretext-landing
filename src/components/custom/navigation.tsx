'use client';

import { Button } from '@/components/ui/button';
import { MessageCircle, Menu, X } from 'lucide-react';
import { useScroll } from '@/components/hooks/use-scroll';
import { useState } from 'react';
import { MobileNav } from './mobile-nav';

const navigationItems = [
  { name: 'Features', href: '#features' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#waitlist' },


];

export function Navigation() {
  const { isScrolled } = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMenuAnimating, setIsMenuAnimating] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleJoinWaitlist = () => {
    scrollToSection('#waitlist');
  };

  const handleMobileMenuToggle = () => {
    if (!isMobileMenuOpen) {
      setIsMobileMenuOpen(true);
      setIsMenuAnimating(true);
    } else {
      setIsMenuAnimating(false);
      setTimeout(() => setIsMobileMenuOpen(false), 500);
    }
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 rounded-lg p-2 transition-all duration-300 hover:scale-110">
              <MessageCircle className="h-6 w-6 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold text-gray-900">HireText</span>
              <div className="text-xs text-blue-600 font-medium -mt-1">Beta</div>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navigationItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-blue-600 font-medium transition-colors duration-200 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-200 group-hover:w-full"></span>
              </button>
            ))}
            <Button 
              className="bg-blue-600 hover:bg-blue-700 px-6 transition-all duration-300 hover:scale-105"
              onClick={handleJoinWaitlist}
            >
              Join Waitlist
            </Button>
          </div>

          {/* Mobile Menu Button with Animation */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300 group"
            onClick={handleMobileMenuToggle}
          >
            <div className="relative w-6 h-6">
              <Menu className={`h-6 w-6 text-gray-700 transition-all duration-300 absolute top-0 left-0 ${
                isMobileMenuOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`} />
              <X className={`h-6 w-6 text-gray-700 transition-all duration-300 absolute top-0 left-0 ${
                isMobileMenuOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`} />
            </div>
          </button>
        </div>
      </nav>
      
      {/* Mobile Navigation */}
      <MobileNav
        isOpen={isMobileMenuOpen}
        onClose={() => {
          setIsMenuAnimating(false);
          setTimeout(() => setIsMobileMenuOpen(false), 300);
        }}
        navigationItems={navigationItems}
        scrollToSection={scrollToSection}
      />
      
      {/* Spacer for fixed nav */}
      <div className="h-20"></div>
    </>
  );
}