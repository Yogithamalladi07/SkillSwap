"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useUser } from "./user-context";

export default function Navbar() {
  const pathname = usePathname();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useUser();

  // Active state checker
  const isActive = (path: string) => {
    if (path === "/skills" && pathname === "/skills") return true;
    if (path === "/booking" && (pathname === "/booking" || pathname === "/recommendations")) return true;
    if (path === "/leaderboard" && pathname === "/leaderboard") return true;
    return false;
  };

  const navItems = [
    { label: "Browse", href: "/skills" },
    { label: "Swap", href: "/booking" },
    { label: "Community", href: "/leaderboard" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl dark:bg-on-surface/70 border-b border-white/20 shadow-[0px_10px_30px_rgba(45,91,255,0.08)] hidden md:block">
      <div className="flex justify-between items-center px-margin-desktop h-20 w-full max-w-container-max mx-auto">
        <div className="flex items-center gap-8">
          <Link href="/" className="font-display-lg text-display-lg font-extrabold text-primary dark:text-primary-fixed hover:opacity-90 transition-opacity">
            SkillSwap
          </Link>
          <div className="flex gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`font-body-md text-body-md transition-all duration-300 scale-95 active:scale-90 pb-1 ${
                  isActive(item.href)
                    ? "text-primary dark:text-primary-fixed border-b-2 border-primary font-bold"
                    : "text-on-surface-variant dark:text-surface-variant hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex gap-2 relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-primary dark:text-primary-fixed-dim hover:bg-surface-variant rounded-full transition-colors relative"
            >
              <span className="material-symbols-outlined block">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full"></span>
            </button>
            
            {showNotifications && (
              <div className="absolute right-0 top-12 w-80 bg-white dark:bg-on-surface rounded-xl border border-surface-container-high p-4 shadow-xl z-50">
                <h4 className="font-label-md text-label-md font-bold mb-2">Notifications</h4>
                <div className="flex flex-col gap-2">
                  <div className="p-2 hover:bg-surface-container rounded-lg text-xs">
                    <p className="font-semibold">Mateo L. accepted your request</p>
                    <p className="text-on-surface-variant text-[10px]">10 minutes ago</p>
                  </div>
                  <div className="p-2 hover:bg-surface-container rounded-lg text-xs">
                    <p className="font-semibold">New match recommendation available</p>
                    <p className="text-on-surface-variant text-[10px]">1 hour ago</p>
                  </div>
                </div>
              </div>
            )}

            <Link
              href="/chat"
              className="p-2 text-primary dark:text-primary-fixed-dim hover:bg-surface-variant rounded-full transition-colors"
            >
              <span className="material-symbols-outlined block">chat_bubble</span>
            </Link>
          </div>

          <Link href="/recommendations" className="bg-primary text-on-primary font-label-md text-label-md py-2 px-4 rounded-xl shadow-[0px_10px_30px_rgba(45,91,255,0.08)] hover:opacity-90 transition-opacity">
            Start Swapping
          </Link>

          <div className="relative">
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant hover:border-primary transition-all flex items-center justify-center cursor-pointer"
            >
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                src={user.avatar}
              />
            </button>
            
            {showDropdown && (
              <div className="absolute right-0 top-12 w-48 bg-white dark:bg-on-surface rounded-xl border border-surface-container-high p-2 shadow-xl z-50 text-left">
                <div className="px-3 py-2 border-b border-outline-variant/30 mb-1">
                  <p className="font-label-md text-label-md font-bold truncate text-on-surface">{user.name}</p>
                  <p className="font-caption text-caption text-on-surface-variant truncate">{user.email}</p>
                </div>
                <Link
                  href="/profile"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">person</span>
                  My Profile
                </Link>
                <Link
                  href="/profile?tab=credits"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">payments</span>
                  Credits ({user.creditBalance})
                </Link>
                <Link
                  href="/profile?tab=settings"
                  onClick={() => setShowDropdown(false)}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-on-surface hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <span className="material-symbols-outlined text-sm">settings</span>
                  Settings
                </Link>
                <hr className="border-outline-variant/30 my-1" />
                <button
                  onClick={() => {
                    setShowDropdown(false);
                    logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-error hover:bg-red-50 rounded-lg transition-colors text-left cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">logout</span>
                  Log Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
