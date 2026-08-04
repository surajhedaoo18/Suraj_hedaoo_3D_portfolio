import React from 'react';
import { Instagram, Youtube } from 'lucide-react';

interface SocialIconProps {
  platform: string;
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({ platform, className = 'w-4 h-4' }) => {
  const normalized = platform.toLowerCase().trim();

  if (normalized.includes('instagram')) {
    return <Instagram className={className} />;
  }

  if (normalized.includes('youtube')) {
    return <Youtube className={className} />;
  }

  if (normalized.includes('artstation')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-label="ArtStation"
      >
        <path d="M12 2L2 19.5h4.8l2.2-4h8l2.2 4H22L12 2zm0 4.5l3.2 5.8H8.8L12 6.5z" />
      </svg>
    );
  }

  if (normalized.includes('behance')) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className={className}
        aria-label="Behance"
      >
        <path d="M22 7h-7V5h7v2zm-1.7 5c-1.3 0-2.3.9-2.6 2.1h5.1c-.2-1.2-1.2-2.1-2.5-2.1zm.2-4.1c-2.8 0-5 2.2-5 5.1s2.2 5.1 5.1 5.1c2.1 0 3.9-1.2 4.7-3h-2.3c-.5.8-1.4 1.2-2.4 1.2-1.4 0-2.5-.9-2.7-2.3h7.8c.1-.3.1-.7.1-1 0-2.8-2.2-5.1-5.3-5.1zM5 3h4.5c2.3 0 4.1 1.2 4.1 3.2 0 1.2-.6 2.2-1.7 2.7 1.5.5 2.3 1.7 2.3 3.3 0 2.3-1.9 3.8-4.5 3.8H5V3zm3.1 5.2h1.6c.9 0 1.5-.4 1.5-1.1 0-.8-.6-1.1-1.5-1.1H8.1v2.2zm0 5.8h1.8c1 0 1.7-.5 1.7-1.3 0-.9-.7-1.3-1.7-1.3H8.1v2.6z" />
      </svg>
    );
  }

  return null;
};
