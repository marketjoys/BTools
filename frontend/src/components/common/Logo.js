import React, { useState } from 'react';

const Logo = ({ className = "h-8 w-8 rounded-lg", showText = true }) => {
  const [logoError, setLogoError] = useState(false);

  // Fallback SVG logo
  const FallbackLogo = () => (
    <div className={`${className} bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center rounded-lg`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="w-5 h-5 text-white"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );

  const logoUrls = [
    '/logo.png',
    'https://marketmindai.com/logo.png',
    '/favicon.ico'
  ];

  const handleImageError = () => {
    setLogoError(true);
  };

  return (
    <div className="flex items-center">
      {!logoError ? (
        <img
          src={logoUrls[0]}
          alt="MarketMindAI"
          className={className}
          onError={handleImageError}
          loading="lazy"
        />
      ) : (
        <FallbackLogo />
      )}
      {showText && (
        <span className="ml-2 text-xl font-bold text-gray-900">MarketMindAI</span>
      )}
    </div>
  );
};

export default Logo;