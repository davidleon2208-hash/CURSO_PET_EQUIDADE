import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

interface RosaPresenterProps {
  message: string;
  isLoading?: boolean; // New prop for loading state
}

const RosaPresenter: React.FC<RosaPresenterProps> = ({ message, isLoading = false }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Check for mobile to adjust default visibility
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!message && !isLoading) return null; // Only render if there's a message or it's loading

  return (
    <div className={`fixed z-50 transition-all duration-500 ease-in-out ${isMobile ? 'bottom-4 right-4' : 'bottom-8 right-8'} flex flex-col items-end`}>
      {isVisible && (
        <div className="mb-4 bg-white border-l-4 border-secondary shadow-2xl rounded-lg p-4 max-w-[280px] relative animate-fade-in-up">
          <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-1 right-1 text-gray-400 hover:text-gray-600"
            aria-label="Fechar mensagem de Rosa"
          >
            <X size={16} />
          </button>
          <div className="text-primary font-bold text-sm mb-1">Rosa diz:</div>
          <p className="text-gray-700 text-sm leading-snug">
            {isLoading ? (
              <span className="flex items-baseline space-x-0.5">
                <span>Rosa está pensando</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-700 animate-dot-blink-1"></span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-700 animate-dot-blink-2"></span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-700 animate-dot-blink-3"></span>
              </span>
            ) : (
              message
            )}
          </p>
          <div className="absolute -bottom-2 right-8 w-4 h-4 bg-white rotate-45 border-b border-r border-gray-100"></div>
        </div>
      )}
      
      <button 
        className={`relative group w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl bg-purple-100 flex items-center justify-center cursor-pointer ${isLoading ? 'animate-pulse-ring' : ''}`}
        onClick={() => setIsVisible(!isVisible)}
        aria-label="Alternar mensagem de Rosa"
        aria-expanded={isVisible}
      >
           <img 
             src="./rosa.png" 
             alt="Rosa dos Santos Nascimento"
             className="w-full h-full object-cover"
           />
        {!isVisible && (
          <div className="absolute top-0 right-0 bg-secondary text-white rounded-full p-1 shadow-md animate-bounce">
            <MessageCircle size={20} />
          </div>
        )}
      </button>
    </div>
  );
};

export default RosaPresenter;