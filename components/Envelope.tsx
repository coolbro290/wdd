import React, { useState } from 'react';

const INVITATION_IMAGE_URL = 'https://i.postimg.cc/9Mc73VXM/Generated-Image-November-16-2025-11-00PM.png';

const Envelope: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSealed, setIsSealed] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showReplay, setShowReplay] = useState(false);

  const handleOpenEnvelope = () => {
    if (isAnimating || isOpen) return;

    setIsAnimating(true);
    setShowReplay(false);
    setIsSealed(false); // Seal fades out

    // Flap opens after seal fades
    setTimeout(() => {
      setIsOpen(true);
    }, 500);

    // Sequence for closing
    setTimeout(() => {
      setIsOpen(false);
    }, 8000);
    
    // Reseal after flap is closed
    setTimeout(() => {
       setIsSealed(true);
    }, 9000);
    
    // End animation and show replay button
    setTimeout(() => {
      setIsAnimating(false);
      setShowReplay(true);
    }, 10000);
  };


  return (
    <div className="flex flex-col items-center gap-8 font-serif">
      <div className="w-[300px] h-[210px] sm:w-[400px] sm:h-[280px] md:w-[500px] md:h-[350px] perspective-[2000px]">
        <div 
          className={`relative w-full h-full transition-transform duration-1000 transform-style-3d ${isOpen ? 'translate-y-[70%]' : ''}`}
        >
          {/* Invitation Card */}
          <div 
            className={`absolute w-[90%] h-[90%] left-[5%] top-[5%] rounded-lg transition-all duration-1000 ease-in-out 
              ${isOpen 
                ? 'translate-y-[-70%] scale-125 z-[20] shadow-2xl' 
                : 'translate-y-0 scale-100 z-[2] shadow-none'
              }`
            }
          >
            <img 
              src={INVITATION_IMAGE_URL} 
              alt="Wedding Invitation" 
              className="w-full h-full object-contain rounded-lg"
            />
          </div>

          {/* Envelope Back */}
          <div className="absolute inset-0 w-full h-full bg-[#fdfdf5] rounded-lg shadow-xl z-[1]"></div>

          {/* Interior Masking Layer - Hides the bottom corners of the card */}
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#fdfdf5] z-[3]"></div>

          {/* Envelope Body (front pieces) */}
          <div className="absolute w-full h-full z-[4]">
            {/* Left side */}
            <div className="absolute left-0 top-0 w-1/2 h-full bg-[#f8f8f0]" style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }}></div>
            {/* Right side */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-[#f8f8f0]" style={{ clipPath: 'polygon(100% 0, 0 50%, 100% 100%)' }}></div>
            {/* Bottom side */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-[#fdfdf5]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
          </div>
          
          {/* Top Flap */}
          <div 
            className={`absolute top-0 left-0 w-full h-1/2 rounded-t-lg transition-transform duration-1000 ease-in-out transform-origin-top z-[5]`}
            style={{ 
                transform: isOpen ? 'rotateX(180deg)' : 'rotateX(0deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
             }}
          >
            <div className="w-full h-full bg-[#f3f3e9]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
          </div>
          {/* Top Flap - Inside */}
           <div 
            className={`absolute top-0 left-0 w-full h-1/2 rounded-t-lg transition-transform duration-1000 ease-in-out transform-origin-top z-[3]`}
            style={{
                transform: isOpen ? 'rotateX(360deg)' : 'rotateX(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
             }}
          >
            <div className="w-full h-full bg-[#fdfdf5]" style={{ clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}></div>
          </div>


          {/* Wax Seal */}
          <button
            onClick={handleOpenEnvelope}
            disabled={isAnimating || !isSealed}
            className={`absolute top-1/2 left-1/2 w-12 h-12 md:w-16 md:h-16 bg-[#c0392b] rounded-full z-10 transition-all duration-500 ease-in-out transform -translate-x-1/2 -translate-y-[calc(50%+2px)] shadow-lg hover:bg-[#a93226] focus:outline-none ${!isSealed ? 'opacity-0 scale-50' : 'opacity-100 scale-100'} ${isSealed && !isAnimating ? 'animate-pulse' : ''}`}
            aria-label="Open invitation"
          >
            <span className="font-great-vibes text-white text-3xl md:text-4xl leading-none">&hearts;</span>
          </button>
        </div>
      </div>
      
      {showReplay && (
        <button
          onClick={handleOpenEnvelope}
          className="mt-8 px-6 py-2 bg-white/80 text-[#5a4a3e] rounded-full shadow-lg hover:bg-white transition-all duration-300 backdrop-blur-sm animate-fade-in"
        >
          View Again
        </button>
      )}

      {!isAnimating && isSealed && (
        <p className="text-center text-lg text-white/90 drop-shadow-md animate-fade-in">
          Click the seal to open
        </p>
      )}
    </div>
  );
};

export default Envelope;