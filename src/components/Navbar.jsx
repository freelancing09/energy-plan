
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Sun,
  ArrowUpRight,
} from "lucide-react";

const navigation = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Solar Energy", path: "/solar" },
  { name: "Water Solutions", path: "/water" },
  { name: "Organic Food", path: "/organic" },
  { name: "Plan AD & Events", path: "/advertising-events" },
  { name: "Our Works", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-lg">

      {/* Top information bar */}
      <div className="hidden bg-green-950 text-white md:block">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between px-8 py-2 text-xs">
          <p>Sustainable solutions for a better future 🌱</p>
          <p className="text-green-100">
            Muzaffarpur, Bihar | Since 2017
          </p>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="mx-auto w-full max-w-[1600px] px-5 sm:px-8 xl:px-10">

        <div className="flex h-[72px] items-center justify-between gap-6">

          {/* LEFT: LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 transition duration-300 hover:rotate-6 hover:scale-105">
              <Sun className="text-orange-500" size={27} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold leading-tight tracking-tight text-green-800">
                ENERGY PLAN
              </h1>
              <p className="text-xs text-slate-500">
                Sustainable Living Solutions
              </p>
            </div>
          </Link>

          {/* CENTRE: DESKTOP LINKS */}
          <div className="hidden flex-1 items-center justify-center gap-4 xl:flex 2xl:gap-6">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `group relative whitespace-nowrap py-3 text-[13px] font-semibold transition-all duration-300 2xl:text-sm ${
                    isActive
                      ? "text-green-700"
                      : "text-slate-600 hover:text-green-700"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {item.name}

                    <span
                      className={`absolute bottom-1 left-0 h-[2px] rounded-full bg-gradient-to-r from-green-600 to-emerald-400 transition-all duration-300 ${
                        isActive
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* RIGHT: ENQUIRY BUTTON */}
          <Link
            to="/contact#enquiry-form"
            className="hidden shrink-0 items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-md shadow-orange-500/20 transition duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-lg xl:inline-flex"
          >
            Enquire Now
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="rounded-lg p-2 text-slate-700 transition hover:bg-green-50 hover:text-green-700 xl:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

        {/* MOBILE / TABLET MENU */}
        {isMenuOpen && (
          <div className="border-t border-slate-100 py-4 xl:hidden">
            <div className="grid gap-1 sm:grid-cols-2">
              {navigation.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "translate-x-1 bg-green-50 text-green-700"
                        : "text-slate-700 hover:translate-x-1 hover:bg-slate-50 hover:text-green-700"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}
            </div>

            <Link
              to="/contact#enquiry-form"
              onClick={closeMenu}
              className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Enquire Now
              <ArrowUpRight size={17} />
            </Link>
          </div>
        )}

      </nav>
    </header>
  );
}

export default Navbar;
