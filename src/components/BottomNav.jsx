import { NavLink, useLocation } from "react-router-dom";
import { Home, BookOpen, Info } from "lucide-react";

const navItems = [
  { to: "/", icon: Home, label: "Beranda" },
  { to: "/informasi", icon: BookOpen, label: "Informasi" },
  { to: "/tentang", icon: Info, label: "Tentang" },
];

export default function BottomNav() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white border-t border-gray-300 dark:bg-gray-900 dark:border-gray-700 shrink-0 shadow-[0_-2px_8px_rgba(0,0,0,0.06)] dark:shadow-[0_-2px_8px_rgba(0,0,0,0.3)]">
      <div className="flex items-center justify-around relative h-16">
        {navItems.map((item) => {
          const isActive = pathname === item.to;
          const center = item.label === "Informasi";

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center transition-all duration-200 hover:scale-110 ${
                center ? "-translate-y-3" : ""
              } ${isActive ? "text-emerald-600" : "text-gray-600 hover:text-emerald-500 dark:text-white dark:hover:text-emerald-400"}`}
            >
              <div
                className={`rounded-full p-2 transition-all duration-200 ${
                  center
                    ? "bg-emerald-600 text-white shadow-lg hover:bg-emerald-500"
                    : ""
                } ${
                  isActive && !center ? "bg-emerald-100" : ""
                }`}
              >
                <item.icon size={center ? 28 : 22} />
              </div>
              <span
                className={`text-[10px] mt-0.5 font-medium ${
                  center ? "mt-1" : ""
                }`}
              >
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
