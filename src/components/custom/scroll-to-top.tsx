'use client';

import { Button } from '@/components/ui/button';
import { ChevronUp } from 'lucide-react';
import { useScroll } from '@/components/hooks/use-scroll';
import { useState, useEffect } from 'react';

export function ScrollToTop() {
  const { isScrolled } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(isScrolled);
  }, [isScrolled]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <Button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg"
      size="icon"
    >
      <ChevronUp className="h-5 w-5" />
    </Button>
  );
}