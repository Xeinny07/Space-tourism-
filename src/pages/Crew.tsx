import { useState, useEffect } from "react";
import data from "../data/data.json";

type CrewType = {
  name: string;
  images: { png: string; webp: string };
  role: string;
  bio: string;
};

export default function Crew() {
  const crew: CrewType[] = data.crew;
  const [active, setActive] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const member = crew[active];

  // Smooth transition effect when changing active crew member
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
      } else if (e.key === 'ArrowRight' && active < crew.length - 1) {
        handleActiveChange(active + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, crew.length]);

  return (
    <main
      className="
        min-h-screen text-white flex flex-col
        bg-no-repeat bg-cover bg-center
        bg-[url('/assets/crew/background-crew-mobile.jpg')]
        md:bg-[url('/assets/crew/background-crew-tablet.jpg')]
        lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]
        overflow-y-auto   
      "
      role="main"
      aria-label="Meet the crew section"
    >
      <div className="flex flex-col flex-grow px-6 md:px-16 lg:px-24 pt-10 md:pt-16">
        {/* Heading */}
        <header>
          <h1 className="uppercase font-barlow-condensed tracking-[2.7px] text-xl mb-12 mt-24 text-center md:text-left">
            <span className="mr-4 font-bold text-gray-500" aria-label="Step 2 of navigation">02</span> 
            Meet your crew
          </h1>
        </header>

        {/* Content wrapper */}
        <div
          className="
            flex flex-col lg:flex-row-reverse lg:items-center
            flex-grow gap-12
          "
        >
          {/* Right: Image */}
          <div className="flex justify-center items-end flex-1">
            <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
              <picture>
                <source
                  srcSet={member.images.webp.replace("./", "/")}
                  type="image/webp"
                />
                <img
                  src={member.images.png.replace("./", "/")}
                  alt={`${member.name} - ${member.role}`}
                  className="
                    w-40 md:w-56 lg:w-[500px] 
                    object-contain
                    max-h-[50vh] md:max-h-[60vh] lg:max-h-none  
                  "
                  loading="lazy"
                  onError={(e) => {
                    console.error('Image failed to load for crew member:', member.name);
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </picture>
            </div>
          </div>

          {/* Left: Text + dots */}
          <div
            className="
              flex-1 flex flex-col 
              items-center text-center 
              lg:items-start lg:text-left 
              justify-center
            "
          >
            <div 
              className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
              role="tabpanel"
              id={`crew-panel-${active}`}
              aria-labelledby={`crew-tab-${active}`}
            >
              <p className="uppercase font-bellefair text-accent mb-4 text-lg md:text-xl tracking-wider">
                {member.role}
              </p>
              <h2 className="uppercase font-bellefair text-[32px] md:text-[48px] lg:text-[56px] mb-6 leading-tight">
                {member.name}
              </h2>
              <p className="font-barlow text-accent max-w-md mb-8 leading-relaxed text-base md:text-lg lg:text-xl">
                {member.bio}
              </p>
            </div>

            {/* Navigation Dots */}
            <nav aria-label="Crew member navigation" role="tablist">
              <div className="flex gap-4 mt-6 md:mt-4 lg:mt-8">
                {crew.map((crewMember, i) => (
                  <button
                    key={i}
                    onClick={() => handleActiveChange(i)}
                    onKeyDown={(e) => handleKeyPress(e, i)}
                    role="tab"
                    aria-selected={active === i}
                    aria-controls={`crew-panel-${i}`}
                    aria-label={`View ${crewMember.name}, ${crewMember.role}`}
                    className={`
                      w-3 h-3 rounded-full transition-all duration-200
                      focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent
                      focus:scale-125
                      ${
                        active === i
                          ? "bg-white scale-110"
                          : "bg-white/30 hover:bg-white/60 hover:scale-105"
                      }
                    `}
                  />
                ))}
              </div>
            </nav>
          </div>
        </div>
      </div>
    </main>
  );
}