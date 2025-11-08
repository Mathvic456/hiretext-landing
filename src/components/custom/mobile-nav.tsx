'use client';

import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navigationItems: { name: string; href: string }[];
  scrollToSection: (sectionId: string) => void;
}

export function MobileNav({ isOpen, onClose, navigationItems, scrollToSection }: MobileNavProps) {
  if (!isOpen) return null;

  const handleNavClick = (href: string) => {
    scrollToSection(href);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Navigation Panel */}
      <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="flex-1 p-6">
            <div className="space-y-4">
              {navigationItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left text-lg font-medium text-gray-700 hover:text-blue-600 py-3 px-4 rounded-lg hover:bg-blue-50 transition-all duration-200"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </nav>

          {/* CTA Section */}
          <div className="p-6 border-t border-gray-200 bg-gray-50">
            <Button 
              className="w-full bg-blue-600 hover:bg-blue-700 h-12 text-lg font-semibold"
              onClick={() => handleNavClick('#waitlist')}
            >
              Join Waitlist
            </Button>
            <p className="text-sm text-gray-600 text-center mt-3">
              Be among the first to try HireText
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}