import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const mainLinks = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Articles", to: "/articles" },
];

const NavBar = () => {
  const navClass = ({ isActive }) =>
    `rounded-xl px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] transition ${
      isActive
        ? "border border-[#9fb57a]/40 bg-[#9fb57a]/10 text-[#dce7c4]"
        : "text-zinc-300 hover:bg-white/5 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#070b10]/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <Logo />

        <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
          <nav className="flex items-center gap-2">
            {mainLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="h-8 w-px bg-white/10" />

          <div className="flex items-center gap-2">
            <NavLink to="/signin" className={navClass}>
              Sign In
            </NavLink>

            <NavLink
              to="/signup"
              className={({ isActive }) =>
                `rounded-xl px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                  isActive
                    ? "bg-[#8db649] text-black"
                    : "bg-[#8db649] text-black hover:bg-[#7aa63c]"
                }`
              }
            >
              Sign Up
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default NavBar;