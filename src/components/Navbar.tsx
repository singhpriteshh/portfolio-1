import { Home, Folder, Briefcase, Wrench, PenTool } from "lucide-react";
import { cn } from "../lib/utils";
import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Folder, label: "Projects", href: "/projects" },
  { icon: Briefcase, label: "Experience", href: "/experience" },
  { icon: Wrench, label: "Tools", href: "/tools" },
  { icon: PenTool, label: "Contact", href: "/contact" },
];

export function Navbar() {
  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav className="flex items-center gap-2 px-3 py-2 bg-[#2A2A2A]/80 backdrop-blur-md border border-white/5 rounded-full shadow-2xl">
        {NAV_ITEMS.map((item, index) => (
          <NavLink
            key={index}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "p-3 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-all duration-300",
                isActive && "text-white bg-white/10",
              )
            }
            aria-label={item.label}
          >
            <item.icon className="w-5 h-5" />
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
