import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";

const navItems = [
  { path: "/", label: "Home", number: "00" },
  { path: "/destination", label: "Destination", number: "01" },
  { path: "/crew", label: "Crew", number: "02" },
  { path: "/technology", label: "Technology", number: "03" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col text-white">
      {/* Header */}
      <header className="absolute top-0 left-0 w-full flex items-center justify-between py-6 px-12 z-50">
        {/* Logo */}
        <img src="/assets/shared/logo.svg" 
         alt="Logo" 
         className="h-10 ml-6 md:ml-12" />

         <div className="hidden md:block flex-grow border-b border-white/30 w-[560px] ml-12 relative z-20 -mr-8" />

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12 bg-white/5 backdrop-blur-md px-12 py-6 uppercase tracking-[2.7px]">
          {navItems.map(({ path, label, number }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `pb-2 border-b-2 transition-colors ${
                  isActive ? "border-white" : "border-transparent hover:border-white/50"
                }`
              }
            >
              <span className="font-bold mr-2">{number}</span>
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden z-50 relative p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {menuOpen ? (
            <img 
              src="/assets/shared/icon-close.svg" 
              alt="Close menu" 
              className="w-6 h-6 filter brightness-0 invert"
            />
          ) : (
            <img src="/assets/shared/icon-hamburger.svg" alt="Open menu" className="w-6 h-6 filter brightness-0 invert" />
          )}
        </button>
      </header>

      {/* Mobile Menu Backdrop */}
      {menuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 md:hidden z-40"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Slide Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-2/3 bg-white/10 backdrop-blur-lg 
        transform transition-transform duration-300 md:hidden z-40
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <nav className="flex flex-col gap-6 mt-24 ml-8 uppercase tracking-[2.7px]">
          {navItems.map(({ path, label, number }) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `pb-1 border-r-4 pr-2 transition-colors ${
                  isActive ? "border-white" : "border-transparent hover:border-white/50"
                }`
              }
            >
              <span className="font-bold mr-2">{number}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Page Content */}
      <Outlet />
    </div>
  );
}