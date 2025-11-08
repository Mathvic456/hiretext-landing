'use client';

import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import { useEffect, useState } from 'react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navigationItems: { name: string; href: string }[];
  scrollToSection: (sectionId: string) => void;
}

export function MobileNav({ isOpen, onClose, navigationItems, scrollToSection }: MobileNavProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Open animation sequence
      setIsVisible(true);
      setTimeout(() => setIsAnimating(true), 10); // Small delay for backdrop
    } else {
      // Close animation sequence
      setIsAnimating(false);
      setTimeout(() => setIsVisible(false), 300); // Match transition duration
    }
  }, [isOpen]);

  const handleNavClick = (href: string) => {
    // Close immediately on nav click
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      scrollToSection(href);
    }, 150);
  };

  const handleClose = () => {
    setIsAnimating(false);
    setTimeout(() => {
      setIsVisible(false);
      onClose();
    }, 300);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop with fade animation */}
      <div 
        className={`absolute inset-0 bg-black transition-all duration-300 ease-in-out ${
          isAnimating ? 'bg-opacity-50' : 'bg-opacity-0'
        }`}
        onClick={handleClose}
      />
      
      {/* Navigation Panel with slide animation */}
      <div 
        className={`absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl transform transition-transform duration-300 ease-out ${
          isAnimating ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header with staggered animation */}
          <div 
            className={`flex items-center justify-between p-6 border-b border-gray-200 transition-all duration-300 delay-100 ${
              isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all duration-200 hover:scale-110"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Items with staggered animations */}
          <nav className="flex-1 p-6">
            <div className="space-y-2">
              {navigationItems.map((item, index) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className={`block w-full text-left text-lg font-medium text-gray-700 hover:text-blue-600 py-4 px-4 rounded-xl hover:bg-blue-50 transition-all duration-300 transform ${
                    isAnimating 
                      ? 'opacity-100 translate-x-0' 
                      : 'opacity-0 translate-x-8'
                  }`}
                  style={{
                    transitionDelay: isAnimating ? `${100 + index * 50}ms` : '0ms'
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </nav>

          {/* CTA Section with delayed animation */}
          <div 
            className={`p-6 border-t border-gray-200 bg-gray-50 transition-all duration-300 delay-300 ${
              isAnimating ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-semibold transition-all duration-300 hover:scale-105"
              onClick={() => handleNavClick('#waitlist')}
            >
              Join Waitlist
            </Button>
            <p className="text-sm text-gray-600 text-center mt-3 transition-opacity duration-300">
              Be among the first to try HireText
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}