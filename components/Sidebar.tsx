"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUser } from "./user-context";

export default function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useUser();

  const isActive = (path: string) => {
    if (path.includes("?")) {
      const [base, query] = path.split("?");
      if (pathname !== base) return false;
      if (typeof window !== "undefined") {
        return window.location.search.includes(query);
      }
      return false;
    }
    return pathname === path;
  };

  const sidebarLinks = [
    { label: "Dashboard", href: "/dashboard", icon: "dashboard" },
    { label: "My Swaps", href: "/booking", icon: "sync_alt" },
    { label: "Learning Path", href: "/skills", icon: "psychology" },
    { label: "Leaderboard", href: "/leaderboard", icon: "leaderboard" },
    { label: "Credits", href: "/profile?tab=credits", icon: "payments" },
    { label: "Settings", href: "/profile?tab=settings", icon: "settings", className: "mt-auto" },
  ];

  const mobileLinks = [
    { label: "Home", href: "/dashboard", icon: "home" },
    { label: "Explore", href: "/skills", icon: "search" },
    { label: "Swaps", href: "/booking", icon: "swap_horiz", highlight: true },
    { label: "Chat", href: "/chat", icon: "chat" },
    { label: "Profile", href: "/profile", icon: "person" },
  ];

  return (
    <>
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex flex-col bg-surface dark:bg-on-surface shadow-md h-full w-64 rounded-xl overflow-hidden glass-panel shrink-0 text-left">
        <div className="p-stack-md border-b border-surface-container-low dark:border-surface-container">
          <div className="flex items-center gap-3 mb-4">
            <img
              alt="Student avatar"
              className="w-12 h-12 rounded-full object-cover border border-outline-variant"
              src={user.avatar}
            />
            <div className="min-w-0">
              <h3 className="font-label-md text-label-md text-on-surface font-bold truncate">{user.name}</h3>
              <p className="font-caption text-caption text-on-surface-variant truncate">{user.email}</p>
            </div>
          </div>
          <Link href="/recommendations" className="block w-full text-center bg-secondary-container text-on-secondary-container font-label-md text-label-md py-2 rounded-xl hover:opacity-90 transition-opacity shadow-sm">
            New Swap Request
          </Link>
        </div>
        
        <nav className="flex-1 overflow-y-auto p-stack-md flex flex-col gap-stack-sm">
          {sidebarLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:translate-x-1 duration-200 font-label-md text-label-md ${
                isActive(link.href)
                  ? "bg-primary-container text-on-primary-container font-bold animate-[pulse_2s_infinite]"
                  : "text-on-surface-variant hover:bg-surface-variant hover:text-primary"
              } ${link.className || ""}`}
            >
              <span className="material-symbols-outlined">{link.icon}</span>
              {link.label}
            </Link>
          ))}
          <button
            onClick={logout}
            className="flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all hover:translate-x-1 duration-200 font-label-md text-label-md text-error hover:bg-red-50 text-left w-full mt-2"
          >
            <span className="material-symbols-outlined">logout</span>
            Logout
          </button>
        </nav>
      </aside>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 w-full lg:hidden rounded-t-xl z-50 bg-surface/80 backdrop-blur-lg dark:bg-on-surface/80 border-t border-white/10 shadow-[0px_-4px_20px_rgba(45,91,255,0.1)] flex justify-around items-center py-2 px-4 h-16">
        {mobileLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={`flex flex-col items-center justify-center tap-highlight-transparent transition-all ${
              link.highlight
                ? "text-primary dark:text-primary-fixed bg-secondary-fixed/30 rounded-full p-2"
                : isActive(link.href)
                ? "text-primary dark:text-primary-fixed font-bold scale-105"
                : "text-on-surface-variant dark:text-surface-variant hover:text-primary"
            }`}
          >
            <span className="material-symbols-outlined">{link.icon}</span>
            <span className="font-caption text-caption">{link.label}</span>
          </Link>
        ))}
      </nav>
    </>
  );
}
