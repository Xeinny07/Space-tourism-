import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <main
      className="
        min-h-screen text-white flex flex-col md:flex-row items-center justify-between
        px-6 md:px-20 py-16 lg:px-32
        pt-24 md:pt-40  
        gap-y-20   
        bg-cover bg-center
        bg-[url('/assets/home/background-home-mobile.jpg')]
        md:bg-[url('/assets/home/background-home-tablet.jpg')]
        lg:bg-[url('/assets/home/background-home-desktop.jpg')]
      "
    >
      {/* Left Side: Text */}
      <div className="max-w-md text-center md:text-left">
        <h1 className="uppercase font-condensed text-xl tracking-[4.75px] text-accent mb-4 mt-10 md:mt-16">
          So, you want to travel to
        </h1>
        <h2 className="mt-10 uppercase font-serif text-[80px] md:text-[120px] lg:text-[150px] leading-none">
          Space
        </h2>
        <p className="mt-10 text-accent leading-relaxed">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>

      {/* Right Side: Explore Button */}
      <div className="mt-16 md:mt-0 flex justify-center md:justify-end w-full md:w-auto  pb-24 md:pb-16">
        <button
          onClick={() => navigate("/destination")}
          className="relative h-40 w-40 md:h-56 md:w-56 lg:h-64 lg:w-64
            rounded-full bg-white text-black uppercase font-serif
            text-2xl md:text-3xl flex items-center justify-center
            transition-all duration-300
            hover:shadow-[0_0_0_60px_rgba(255,255,255,0.1)]
          "
        >
          Explore
        </button>
      </div>
    </main>
  );
}