'use client';

/**
 * Scroll Animation Utility
 * Replicates Webflow's scroll-triggered animations using Intersection Observer
 */

export function initScrollAnimations() {
  // Check if we're in the browser
  if (typeof window === 'undefined') return;

  // Helper function to check if element is in viewport
  const isInViewport = (element: Element) => {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= -50 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + 50 &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  };

  // Create Intersection Observer
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          // Optionally unobserve after animation to improve performance
          // observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1, // Trigger when 10% of element is visible
      rootMargin: '0px 0px -50px 0px', // Start animation slightly before element enters viewport
    }
  );

  // Get all elements with data-scroll-animate attribute
  const animatedElements = document.querySelectorAll('[data-scroll-animate]');
  
  // Function to check and animate elements in viewport
  const checkAndAnimateViewport = () => {
    animatedElements.forEach((el) => {
      if (isInViewport(el) && !el.classList.contains('animate-in')) {
        el.classList.add('animate-in');
      }
    });
  };
  
  // Immediately check for elements in viewport (for initial load)
  // Use multiple requestAnimationFrame calls to ensure DOM is fully rendered
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      checkAndAnimateViewport();
    });
  });
  
  // Also check after a short delay to catch any elements that might have been missed
  setTimeout(checkAndAnimateViewport, 100);
  
  // Observe all elements for future scroll events
  animatedElements.forEach((el) => observer.observe(el));

  return () => {
    // Cleanup function
    animatedElements.forEach((el) => observer.unobserve(el));
  };
}

