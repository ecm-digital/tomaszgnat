
export const initGoogleAnalytics = () => {
  // Ensure window and dataLayer are available
  if (typeof window !== 'undefined') {
    window.dataLayer = window.dataLayer || [];
    
    function gtag(...args: any[]) {
      window.dataLayer.push(args);
    }

    // Load Google Analytics script dynamically
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=G-2DE0M9P4YQ';
    document.head.appendChild(script);

    // Initialize tracking
    gtag('js', new Date());
    gtag('config', 'G-2DE0M9P4YQ');
  }
};
