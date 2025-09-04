import { useState } from "react";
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
  const planet = destinations[active];

  return (
    <main
      className="
        min-h-screen text-white px-6 md:px-20 py-32
        bg-cover bg-center
        bg-[url('/assets/destination/background-destination-mobile.jpg')]
        md:bg-[url('/assets/destination/background-destination-tablet.jpg')]
        lg:bg-[url('/assets/destination/background-destination-desktop.jpg')]
      "
    >
      <h1 className="uppercase font-condensed tracking-[2.7px] text-xl mb-12 text-center pb-10 md:text-left">
        <span className="mr-4 font-bold text-gray-500">01</span> Pick your destination
      </h1>

      <div className="flex flex-col md:flex-row items-center gap-12">
        {/* Left: Planet Image */}
        <div className="flex-1 flex justify-center">
          <img
            src={planet.images.png.replace("./", "/")}
            alt={planet.name}
            className="h-[200px] md:h-[350px] lg:h-[450px]"
          />
        </div>

        {/* Right: Planet Info */}
        <div className="flex-1 text-center md:text-left">
          {/* Tabs */}
          <div className="flex gap-6 justify-center md:justify-start mb-6 uppercase tracking-[2.7px]">
            {destinations.map((d, i) => (
              <button
                key={d.name}
                onClick={() => setActive(i)}
                className={`pb-2 border-b-2 transition-colors ${
                  active === i
                    ? "border-white"
                    : "border-transparent hover:border-white/50"
                }`}
              >
                {d.name}
              </button>
            ))}
          </div>

          {/* Planet Info */}
          <h2 className="uppercase font-serif text-[56px] md:text-[80px] mb-4">
            {planet.name}
          </h2>
          <p className="text-accent max-w-md mx-auto md:mx-0">
            {planet.description}
          </p>

          <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row gap-8 md:gap-16 uppercase text-sm tracking-[2.36px]">
            <div>
              <p className="text-accent mb-2">Avg. distance</p>
              <p className="font-serif text-2xl">{planet.distance}</p>
            </div>
            <div>
              <p className="text-accent mb-2">Est. travel time</p>
              <p className="font-serif text-2xl">{planet.travel}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}