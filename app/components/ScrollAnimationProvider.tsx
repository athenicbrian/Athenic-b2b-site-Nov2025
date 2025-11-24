'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { initScrollAnimations } from '../utils/scrollAnimations';

export default function ScrollAnimationProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Initialize scroll animations after DOM is ready
    // Use requestAnimationFrame to ensure DOM is fully rendered
    let cleanup: (() => void) | undefined;
    
    const init = () => {
      // Clean up previous instance if it exists
      if (cleanup) {
        cleanup();
      }
      cleanup = initScrollAnimations();
    };

    // Initialize with multiple delays to ensure DOM is ready
    // This is especially important on client-side navigation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        init();
        // Also check again after a short delay to catch any late-rendering elements
        setTimeout(init, 100);
      });
    });

    return () => {
      if (cleanup) {
        cleanup();
      }
    };
  }, [pathname]); // Re-run when route changes

  return <>{children}</>;
}

