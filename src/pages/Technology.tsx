import { useState, useEffect } from "react";
import data from "../data/data.json";

type TechnologyType = {
  name: string;
  images: { portrait: string; landscape: string };
  description: string;
};

export default function Technology() {
  const tech: TechnologyType[] = data.technology;
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const item = tech[active];

  // Smooth transition effect when changing active item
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
      } else if (e.key === 'ArrowRight' && active < tech.length - 1) {
        handleActiveChange(active + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, tech.length]);

  return (
    <main
      className="
        min-h-screen text-white flex flex-col
        bg-no-repeat bg-cover bg-center
        bg-[url('/assets/technology/background-technology-mobile.jpg')]
        md:bg-[url('/assets/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]
      "
      role="main"
      aria-label="Space technology section"
    >
      <div className="flex flex-col flex-grow px-6 md:px-20 py-10 md:py-16">
        {/* Heading */}
        <header>
          <h1 className="uppercase font-condensed tracking-[2.7px] text-xl mb-8 text-center md:text-left mt-12 md:mt-20">
            <span className="mr-4 font-bold text-gray-500" aria-label="Step 3 of navigation">03</span> 
            Space launch 101
          </h1>
        </header>

        {/* Content */}
        <div
          className="
            flex flex-col lg:flex-row-reverse flex-grow
            items-center lg:items-center gap-12
          "
        >
          {/* Right: Image */}
          <div className="flex-1 flex justify-center lg:justify-end items-center">
            <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
              <picture>
                <source
                  media="(min-width:1024px)"
                  srcSet={item.images.portrait.replace("./", "/")}
                />
                <img
                  src={item.images.landscape.replace("./", "/")}
                  alt={`${item.name} - space launch technology vehicle`}
                  className="w-full h-full lg:max-w-none lg:h-[600px] object-contain"
                  loading="lazy"
                  onError={(e) => {
                    console.error('Image failed to load:', item.name);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </picture>
            </div>
          </div>

          {/* Left: Text + Buttons */}
          <div
            className="
              flex-1 flex flex-col lg:flex-row
              gap-8 lg:gap-12
              justify-center lg:justify-center
              items-center lg:items-start
              text-center lg:text-left
            "
          >
            {/* Numbered buttons */}
            <nav aria-label="Technology navigation" role="tablist">
              <div className="flex lg:flex-col gap-6">
                {tech.map((techItem, i) => (
                  <button
                    key={i}
                    onClick={() => handleActiveChange(i)}
                    onKeyDown={(e) => handleKeyPress(e, i)}
                    role="tab"
                    aria-selected={active === i}
                    aria-controls={`technology-panel-${i}`}
                    aria-label={`View ${techItem.name} details`}
                    className={`
                      w-12 h-12 rounded-full border flex items-center justify-center 
                      text-lg font-bold transition-all duration-200 
                      focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent
                      ${
                        active === i
                          ? "bg-white text-black border-white"
                          : "border-white/50 text-white hover:bg-white/20 hover:border-white"
                      }
                    `}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </nav>

            {/* Info */}
            <div 
              className={`max-w-md transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
              role="tabpanel"
              id={`technology-panel-${active}`}
              aria-labelledby={`technology-tab-${active}`}
            >
              <p className="uppercase text-accent mb-2 text-sm md:text-base tracking-wider">
                The terminology…
              </p>
              <h2 className="uppercase font-serif text-[32px] md:text-[48px] lg:text-[56px] mb-4 leading-tight">
                {item.name}
              </h2>
              <p className="text-accent text-base md:text-lg leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}