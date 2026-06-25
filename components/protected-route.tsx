"use client";

import { useUser } from "./user-context";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, isHydrated } = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isHydrated) {
      if (!user.loggedIn && pathname !== "/login" && pathname !== "/") {
        router.replace("/login");
      } else {
        setLoading(false);
      }
    }
  }, [user.loggedIn, isHydrated, router, pathname]);

  if (loading && pathname !== "/login" && pathname !== "/") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface">
        <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
