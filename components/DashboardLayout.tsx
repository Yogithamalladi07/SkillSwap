import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout Area */}
      <main className="flex-1 flex pt-20 md:pt-24 lg:pt-20 px-4 md:px-margin-desktop max-w-container-max mx-auto w-full gap-gutter h-[calc(100vh-80px)] overflow-hidden pb-16 lg:pb-0">
        {/* Navigation panel */}
        <Sidebar />

        {/* Content panel */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
