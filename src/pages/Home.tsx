import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Home() {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleExploreClick = () => {
    navigate("/destination");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleExploreClick();
    }
  };

  return (
    <main
      className="
        h-screen text-white flex flex-col lg:flex-row items-center justify-between
        px-6 md:px-20 lg:px-32
        pt-[112px] md:pt-[144px] lg:pt-[160px]   /* exact top spacing */
        pb-[80px] md:pb-[96px] lg:pb-[120px]     /* exact bottom spacing */
        bg-cover bg-center overflow-hidden
        bg-[url('/assets/home/background-home-mobile.jpg')]
        md:bg-[url('/assets/home/background-home-tablet.jpg')]
        lg:bg-[url('/assets/home/background-home-desktop.jpg')]
      "
      role="main"
      aria-label="Space tourism home page"
    >
      {/* Left Side: Text */}
      <div className="max-w-md text-center lg:text-left space-y-6 mb-8 lg:mb-0">
        <header>
          <h1 className="uppercase font-condensed text-xl tracking-[4.75px] text-accent mb-4">
            So, you want to travel to
          </h1>
          <h2 className="uppercase font-serif text-[80px] md:text-[120px] lg:text-[150px] leading-none mb-6">
            Space
          </h2>
        </header>
        
        <p 
          className="text-accent leading-relaxed text-base md:text-lg max-w-md mx-auto lg:mx-0"
          role="complementary"
          aria-label="Space tourism description"
        >
          Let's face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we'll give you a truly out of this world
          experience!
        </p>
      </div>

      {/* Right Side: Explore Button */}
      <div className="flex justify-center lg:justify-end w-full lg:w-auto">
        <button
          onClick={handleExploreClick}
          onKeyDown={handleKeyPress}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocus={() => setIsHovered(true)}
          onBlur={() => setIsHovered(false)}
          aria-label="Start exploring space destinations"
          className={`
            relative h-44 w-44 md:h-56 md:w-56 lg:h-64 lg:w-64
            rounded-full bg-white text-black uppercase font-serif
            text-2xl md:text-3xl flex items-center justify-center
            transition-all duration-500 ease-out
            focus:outline-none focus:ring-4 focus:ring-white/50 focus:ring-offset-4 focus:ring-offset-transparent
            transform hover:scale-110 focus:scale-110
            ${isHovered 
              ? 'shadow-[0_0_0_80px_rgba(255,255,255,0.1)] scale-110' 
              : 'shadow-[0_0_0_0px_rgba(255,255,255,0.1)] scale-100'
            }
          `}
        >
          <span className="relative z-10 transition-transform duration-300">
            Explore
          </span>
          
          {/* Animated ring effect */}
          <div 
            className={`
              absolute inset-0 rounded-full border-2 border-white/20
              transition-all duration-700 ease-out
              ${isHovered 
                ? 'scale-150 opacity-0' 
                : 'scale-100 opacity-100'
              }
            `}
          />
        </button>
      </div>
    </main>
  );
}