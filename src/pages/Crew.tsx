import { useState } from "react";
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
  const member = crew[active];

  return (
    <main
      className="
        min-h-screen text-white flex flex-col
        bg-no-repeat bg-cover bg-center
        bg-[url('/assets/crew/background-crew-mobile.jpg')]
        md:bg-[url('/assets/crew/background-crew-tablet.jpg')]
        lg:bg-[url('/assets/crew/background-crew-desktop.jpg')]
      "
    >
      <div className="flex flex-col flex-grow px-6 md:px-20 lg:px-30 pt-10 md:pt-16">
        {/* Heading */}
        <h1 className="uppercase font-barlow-condensed tracking-[2.7px] text-xl mb-12 mt-24 text-center md:text-left">
          <span className="mr-4 font-bold text-gray-500">02</span> Meet your crew
        </h1>

        {/* Content wrapper */}
        <div
          className="
            flex flex-col lg:flex-row-reverse lg:items-center
            flex-grow gap-12
          "
        >
          {/* Right: Image (desktop) (mobile/tablet) */}
          <div className="flex justify-center items-end flex-1">
            <img
              src={member.images.png.replace("./", "/")}
              alt={member.name}
              className="w-40 md:w-60 lg:w-[500px] object-contain"
            />
          </div>

          {/* Left: Text + dots */}
          <div className="flex-1 flex flex-col items-center text-center lg:items-start lg:text-left justify-center">
            <p className="uppercase font-bellefair text-accent mb-6 text-lg">{member.role}</p>
            <h2 className="uppercase font-bellefair text-[32px] md:text-[56px] mb-8">
              {member.name}
            </h2>
            <p className="font-barlow text-accent max-w-md mb-12 leading-relaxed text-lg md:text-xl">{member.bio}</p>

            {/* Dots */}
            <div className="flex gap-4 mt-4">
              {crew.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    active === i
                      ? "bg-white"
                      : "bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}