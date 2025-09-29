import { useEffect } from 'react';

const useScrollToTop = () => {
  useEffect(() => {
    const scrollToTop = () => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    };

    // Small delay to ensure the component is mounted
    const timer = setTimeout(scrollToTop, 100);

    return () => clearTimeout(timer);
  }, []);
};

export default useScrollToTop;