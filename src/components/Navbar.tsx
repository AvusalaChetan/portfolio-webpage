import { RiContrast2Line } from "react-icons/ri";
import { NavLink } from "react-router";
import { useTheme } from "../hooks/useTheme";
import type { Navigation } from "../types/index";

const Navbar = () => {
  
  const navigation: Navigation[] = [
    {title: "overview", to: "/"},
    {title: "about", to: "/about"},
    {title: "skills", to: "/skills"},
    {title: "projects", to: "/projects"},
    // {title: "open source", to: "/open-source"},
    {title: "connect", to: "/connect"},
    {title: "ask me", to: "/ai"},
  ];

  const {setTheme} = useTheme();

  return (
    <div className="flex min-w-0 items-center justify-between gap-6 border-b border-(--border) bg-(--bg) px-5">
      <nav className="flex min-w-0 gap-6 overflow-x-auto">
        {navigation.map((n: Navigation) => (
          <NavLink
            key={n.title}
            to={n.to}
            className={({isActive}) => {
              return `whitespace-nowrap border-b-2 py-4 text-sm capitalize transition-colors ${
                isActive
                  ? "border-(--accent) font-medium text-(--accent)"
                  : "border-transparent text-(--muted) hover:text-(--accent)"
              }`;
            }}
          >
            {n.title}
          </NavLink>
        ))}
      </nav>
      <button
        aria-label="Toggle color theme"
        className="shrink-0 text-(--muted) transition-colors hover:text-(--accent)"
        onClick={() => setTheme((p) => (p === "light" ? "dark" : "light"))}
      >
        <RiContrast2Line size={18} />
      </button>
    </div>
  );
};

export default Navbar;
