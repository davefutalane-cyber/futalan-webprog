import { NavLink } from "react-router-dom";
import Logo from "./Logo";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Articles", to: "/articles" },
];

const Navbar = () => {
  return (
    <header className="lex-navbar sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
        <div className="max-w-[520px] flex-1">
          <Logo />
        </div>

        <nav className="lex-pill shrink-0 rounded-xl px-2 py-2">
          <div className="flex items-center gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-lg px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] transition ${
                    isActive
                      ? "lex-pill-active"
                      : "text-zinc-300 hover:bg-white/5 hover:text-[#cdd8b7]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;