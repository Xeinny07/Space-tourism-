import { useState } from "react";
import data from "../data/data.json";

type TechnologyType = {
  name: string;
  images: { portrait: string; landscape: string };
  description: string;
};

export default function Technology() {
  const tech: TechnologyType[] = data.technology;
  const [active, setActive] = useState(0);
  const item = tech[active];

  return (
    <main
      className="
        min-h-screen text-white flex flex-col
        bg-no-repeat bg-cover bg-center
        bg-[url('/assets/technology/background-technology-mobile.jpg')]
        md:bg-[url('/assets/technology/background-technology-tablet.jpg')]
        lg:bg-[url('/assets/technology/background-technology-desktop.jpg')]
      "
    >
      <div className="flex flex-col flex-grow px-6 md:px-20 py-10 md:py-16">
        {/* Heading */}
        <h1 className="uppercase font-condensed tracking-[2.7px] text-xl mb-8 text-center md:text-left mt-12 md:mt-20 ">
          <span className="mr-4 font-bold text-gray-500">03</span> Space launch 101
        </h1>

        {/* Content */}
        <div
          className="
            flex flex-col lg:flex-row-reverse flex-grow
            items-center lg:items-center gap-12
          "
        >
          {/* Right: Image */}
          <div className="flex-1 flex justify-center lg:justify-end items-center">
            <picture>
              <source
                media="(min-width:1024px)"
                srcSet={item.images.portrait.replace("./", "/")}
              />
              <img
                src={item.images.landscape.replace("./", "/")}
                alt={item.name}
                className="w-full h-full lg:max-w-none lg:h-[600px] object-contain"
              />
            </picture>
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
            <div className="flex lg:flex-col gap-6">
              {tech.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-12 h-12 rounded-full border flex items-center justify-center text-lg font-bold transition-colors ${
                    active === i
                      ? "bg-white text-black"
                      : "border-white/50 text-white hover:bg-white/20"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            {/* Info */}
            <div className="max-w-md">
              <p className="uppercase text-accent mb-2">The terminology…</p>
              <h2 className="uppercase font-serif text-[32px] md:text-[48px] mb-4">
                {item.name}
              </h2>
              <p className="text-accent">{item.description}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}