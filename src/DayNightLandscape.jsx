import React, { useState } from 'react';
import { Sun, Moon, Star } from 'lucide-react';

const DayNightLandscape = () => {
  const [isDay, setIsDay] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const toggleDayNight = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setIsDay(!isDay);
      setTimeout(() => setIsTransitioning(false), 500);
    }, 500);
  };

  // Animated stars component
  const AnimatedStars = () => {
    const stars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 60,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 3
    }));

    return (
      <>
        {stars.map((star) => (
          <div
            key={star.id}
            className={`absolute transition-all duration-1000 ${
              isDay ? 'opacity-0 scale-0' : 'opacity-100 scale-100'
            }`}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDelay: `${star.delay}s`
            }}
          >
            <Star
              size={star.size}
              className="text-yellow-200 animate-pulse fill-current"
              style={{ filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.8))' }}
            />
          </div>
        ))}
      </>
    );
  };

  // Floating clouds component
  const FloatingClouds = () => {
    const clouds = Array.from({ length: 6 }, (_, i) => ({
      id: i,
      left: Math.random() * 120 - 20,
      top: Math.random() * 40 + 10,
      size: Math.random() * 60 + 40,
      speed: Math.random() * 30 + 20
    }));

    return (
      <>
        {clouds.map((cloud) => (
          <div
            key={cloud.id}
            className={`absolute rounded-full transition-all duration-1000 ${
              isDay 
                ? 'bg-white opacity-80' 
                : 'bg-gray-700 opacity-40'
            }`}
            style={{
              left: `${cloud.left}%`,
              top: `${cloud.top}%`,
              width: `${cloud.size}px`,
              height: `${cloud.size * 0.6}px`,
              animation: `float-${cloud.id} ${cloud.speed}s infinite linear`,
              filter: 'blur(1px)'
            }}
          />
        ))}
        <style>{`
          ${clouds.map(cloud => `
            @keyframes float-${cloud.id} {
              from { transform: translateX(-100px); }
              to { transform: translateX(calc(100vw + 100px)); }
            }
          `).join('')}
        `}</style>
      </>
    );
  };

  // Birds animation for day
  const FlyingBirds = () => {
    const birds = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 30 + 20,
      delay: Math.random() * 5,
      speed: Math.random() * 15 + 10
    }));

    return (
      <>
        {birds.map((bird) => (
          <div
            key={bird.id}
            className={`absolute transition-all duration-1000 ${
              isDay ? 'opacity-60' : 'opacity-0'
            }`}
            style={{
              left: `${bird.left}%`,
              top: `${bird.top}%`,
              animationDelay: `${bird.delay}s`
            }}
          >
            <div 
              className="w-3 h-1 bg-gray-800 transform rotate-45 animate-pulse"
              style={{
                animation: `fly-${bird.id} ${bird.speed}s infinite linear`,
              }}
            />
          </div>
        ))}
        <style>{`
          ${birds.map(bird => `
            @keyframes fly-${bird.id} {
              0%, 100% { transform: translateY(0px) rotate(45deg); }
              50% { transform: translateY(-10px) rotate(45deg); }
            }
          `).join('')}
        `}</style>
      </>
    );
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Dynamic Background Gradient with Smooth Overlay Transition */}
      <div className="absolute inset-0">
        {/* Day Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-blue-400 via-blue-300 to-orange-200 transition-opacity duration-[3000ms] ease-in-out ${
            isDay ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Night Background */}
        <div
          className={`absolute inset-0 bg-gradient-to-b from-gray-900 via-blue-900 to-purple-900 transition-opacity duration-[3000ms] ease-in-out ${
            isDay ? 'opacity-0' : 'opacity-100'
          }`}
        />
      </div>

      {/* Stars */}
      <AnimatedStars />

      {/* Clouds */}
      <FloatingClouds />

      {/* Birds */}
      <FlyingBirds />

      {/* Sun/Moon with Enhanced Smooth Movement */}
      <div
        className={`absolute transition-all duration-[3000ms] ease-in-out transform ${
          isDay
            ? 'top-16 right-20 scale-100 rotate-0 opacity-100'
            : 'top-20 left-20 scale-110 -rotate-12 opacity-100'
        }`}
      >
        <div className="relative">
          {/* Sun */}
          <Sun
            size={80}
            className={`absolute text-yellow-400 transition-all duration-[3000ms] ease-in-out ${
              isDay ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
            }`}
            style={{
              filter: 'drop-shadow(0 0 30px rgba(255, 193, 7, 0.8))',
              animation: isDay ? 'gentle-pulse 4s ease-in-out infinite' : 'none'
            }}
          />
          {/* Moon */}
          <Moon
            size={70}
            className={`absolute text-yellow-100 fill-current transition-all duration-[3000ms] ease-in-out ${
              isDay ? 'opacity-0 scale-50' : 'opacity-100 scale-100'
            }`}
            style={{
              filter: 'drop-shadow(0 0 20px rgba(255, 255, 255, 0.6))',
              animation: !isDay ? 'gentle-glow 3s ease-in-out infinite' : 'none'
            }}
          />
        </div>
      </div>

      {/* Mountain Silhouette */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1200 300"
          className={`w-full h-auto transition-all duration-1000 ${
            isDay ? 'fill-green-600' : 'fill-gray-800'
          }`}
        >
          <path d="M0,300 L0,200 L200,100 L400,150 L600,80 L800,120 L1000,90 L1200,140 L1200,300 Z" />
        </svg>
      </div>

      {/* Trees */}
      <div className="absolute bottom-16 left-10">
        <div
          className={`w-4 h-20 transition-colors duration-1000 ${
            isDay ? 'bg-amber-800' : 'bg-gray-900'
          }`}
        />
        <div
          className={`w-12 h-12 -mt-8 ml-2 rounded-full transition-colors duration-1000 ${
            isDay ? 'bg-green-500' : 'bg-gray-700'
          }`}
        />
      </div>

      <div className="absolute bottom-20 right-32">
        <div
          className={`w-6 h-24 transition-colors duration-1000 ${
            isDay ? 'bg-amber-800' : 'bg-gray-900'
          }`}
        />
        <div
          className={`w-16 h-16 -mt-10 ml-1 rounded-full transition-colors duration-1000 ${
            isDay ? 'bg-green-600' : 'bg-gray-700'
          }`}
        />
      </div>

      {/* City Silhouette */}
      <div className="absolute bottom-0 right-0">
        <div className="flex items-end space-x-1">
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className={`transition-colors duration-1000 ${
                isDay ? 'bg-gray-600' : 'bg-gray-900'
              }`}
              style={{
                width: `${Math.random() * 20 + 15}px`,
                height: `${Math.random() * 100 + 80}px`,
              }}
            >
              {/* Windows */}
              {!isDay && (
                <div className="grid grid-cols-2 gap-1 p-1 h-full">
                  {Array.from({ length: Math.floor(Math.random() * 6) + 4 }, (_, j) => (
                    <div
                      key={j}
                      className={`w-2 h-2 ${
                        Math.random() > 0.6 ? 'bg-yellow-300' : 'bg-transparent'
                      }`}
                      style={{
                        boxShadow: 'inset 0 0 4px rgba(255, 255, 0, 0.8)',
                        animation: Math.random() > 0.8 ? 'flicker 2s infinite' : 'none'
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Street Lamps */}
      {!isDay && (
        <div className="absolute bottom-32 left-32">
          <div className="w-2 h-16 bg-gray-800" />
          <div
            className="w-8 h-6 -mt-2 -ml-3 bg-yellow-200 rounded-full"
            style={{
              filter: 'blur(2px)',
              boxShadow: '0 0 20px rgba(255, 255, 0, 0.8)',
            }}
          />
        </div>
      )}

      {/* Ground/Grass */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-16 transition-colors duration-1000 ${
          isDay ? 'bg-green-400' : 'bg-gray-800'
        }`}
        style={{
          background: isDay
            ? 'linear-gradient(to top, #22c55e, #4ade80)'
            : 'linear-gradient(to top, #1f2937, #374151)',
        }}
      />

      {/* Interactive Toggle Button */}
      <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-10">
        <button
          onClick={toggleDayNight}
          disabled={isTransitioning}
          className={`px-8 py-4 rounded-full font-bold text-white transition-all duration-300 transform hover:scale-110 active:scale-95 shadow-lg ${
            isTransitioning
              ? 'bg-gray-500 cursor-not-allowed'
              : isDay
              ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-400/50'
              : 'bg-orange-500 hover:bg-orange-600 shadow-orange-400/50'
          }`}
          style={{
            filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
          }}
        >
          {isTransitioning
            ? 'Transitioning...'
            : isDay
            ? '🌙 Switch to Night'
            : '☀️ Switch to Day'}
        </button>
      </div>



      {/* CSS Animations */}
      <style>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        
        @keyframes gentle-pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
            filter: drop-shadow(0 0 30px rgba(255, 193, 7, 0.8));
          }
          50% {
            opacity: 0.9;
            transform: scale(1.02);
            filter: drop-shadow(0 0 40px rgba(255, 193, 7, 1));
          }
        }
        
        @keyframes gentle-glow {
          0%, 100% {
            filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.6));
          }
          50% {
            filter: drop-shadow(0 0 30px rgba(255, 255, 255, 0.8));
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  );
};

export default DayNightLandscape;
