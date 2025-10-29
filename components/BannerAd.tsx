import React from 'react';

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

interface BannerAdProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

const BannerAd: React.FC<BannerAdProps> = ({ message, isVisible, onClose }) => {
  if (!isVisible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 p-4 animate-slide-in-up">
      <div className="container mx-auto">
        <div className="bg-royal-blue text-white rounded-lg shadow-lg p-4 flex items-center justify-between">
          <p className="font-semibold text-sm md:text-base text-gold">{message}</p>
          <button
            onClick={onClose}
            className="text-white hover:text-gold transition-colors"
            aria-label="Close ad banner"
          >
            <CloseIcon />
          </button>
        </div>
      </div>
    </div>
  );
};

export default BannerAd;
