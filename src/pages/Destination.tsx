import { useState, useEffect } from "react";
import data from "../data/data.json";

type DestinationType = {
  name: string;
  images: { png: string; webp: string };
  description: string;
  distance: string;
  travel: string;
};

export default function Destination() {
  const destinations: DestinationType[] = data.destinations;
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const planet = destinations[active];

  // Smooth transition effect when changing active destination
  const handleActiveChange = (index: number) => {
    if (index === active) return;
    
    setIsTransitioning(true);
    setTimeout(() => {
      setActive(index);
      setIsTransitioning(false);
    }, 150);
  };

  // Keyboard navigation support
  const handleKeyPress = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleActiveChange(index);
    }
  };

  // Arrow key navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' && active > 0) {
        handleActiveChange(active - 1);
      } else if (e.key === 'ArrowRight' && active < destinations.length - 1) {
        handleActiveChange(active + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, destinations.length]);

  return (
    <main
      className="
        min-h-screen text-white 
        px-6 md:px-20 lg:px-32
        pt-28 md:pt-40 pb-16   
        bg-cover bg-center
        bg-[url('/assets/destination/background-destination-mobile.jpg')]
        md:bg-[url('/assets/destination/background-destination-tablet.jpg')]
        lg:bg-[url('/assets/destination/background-destination-desktop.jpg')]
        overflow-x-hidden     
      "
      role="main"
      aria-label="Space destination selection"
    >
      {/* Heading */}
      <header>
        <h1 className="uppercase font-condensed tracking-[2.7px] text-xl mb-12 text-center md:text-left">
          <span className="mr-4 font-bold text-gray-500" aria-label="Step 1 of navigation">01</span> 
          Pick your destination
        </h1>
      </header>

      {/* Content */}
      <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
        {/* Planet Image */}
        <div className="flex-1 flex justify-center relative z-10">
          <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
            <picture>
              <source
                srcSet={planet.images.webp.replace("./", "/")}
                type="image/webp"
              />
              <img
                src={planet.images.png.replace("./", "/")}
                alt={`${planet.name} - destination planet`}
                className="
                  h-[200px] md:h-[300px] lg:h-[450px] 
                  object-contain
                  max-w-full
                  animate-[spin_60s_linear_infinite]
                "
                loading="lazy"
                onError={(e) => {
                  console.error('Image failed to load for destination:', planet.name);
                  e.currentTarget.style.display = 'none';
                }}
              />
            </picture>
          </div>
        </div>

        {/* Planet Info */}
        <div className="flex-1 text-center lg:text-left max-w-2xl mx-auto lg:mx-0">
          {/* Tabs */}
          <nav aria-label="Destination navigation" role="tablist">
            <div className="flex gap-6 justify-center lg:justify-start mb-8 uppercase tracking-[2.7px]">
              {destinations.map((destination, i) => (
                <button
                  key={destination.name}
                  onClick={() => handleActiveChange(i)}
                  onKeyDown={(e) => handleKeyPress(e, i)}
                  role="tab"
                  aria-selected={active === i}
                  aria-controls={`destination-panel-${i}`}
                  aria-label={`View ${destination.name} destination details`}
                  className={`
                    pb-2 border-b-2 transition-all duration-200 text-sm md:text-base
                    focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent
                    ${
                      active === i
                        ? "border-white text-white"
                        : "border-transparent text-accent hover:border-white/50 hover:text-white"
                    }
                  `}
                >
                  {destination.name}
                </button>
              ))}
            </div>
          </nav>

          {/* Planet Info */}
          <div 
            className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
            role="tabpanel"
            id={`destination-panel-${active}`}
            aria-labelledby={`destination-tab-${active}`}
          >
            <h2 className="uppercase font-serif text-[56px] md:text-[80px] lg:text-[100px] mb-6 leading-tight">
              {planet.name}
            </h2>
            <p className="text-accent max-w-md mx-auto lg:mx-0 leading-relaxed text-lg md:text-xl mb-8">
              {planet.description}
            </p>

            {/* Stats */}
            <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row gap-8 md:gap-16 justify-center lg:justify-start uppercase text-sm tracking-[2.36px]">
              <div className="text-center lg:text-left">
                <p className="text-accent mb-2">Avg. distance</p>
                <p className="font-serif text-2xl text-white" aria-label={`Average distance: ${planet.distance}`}>
                  {planet.distance}
                </p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-accent mb-2">Est. travel time</p>
                <p className="font-serif text-2xl text-white" aria-label={`Estimated travel time: ${planet.travel}`}>
                  {planet.travel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}