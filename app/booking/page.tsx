"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { useUser, BookingRequest } from "@/components/user-context";

export default function BookingPage() {
  const { bookings, addBooking } = useUser();
  const [selectedDay, setSelectedDay] = useState<number | null>(6);
  const [mode, setMode] = useState<"online" | "offline">("online");
  const [showModal, setShowModal] = useState(false);

  // Dynamic Date Manager state (default: October 2026)
  const [currentDate, setCurrentDate] = useState(() => new Date(2026, 9, 1));

  // New booking form states
  const [selectedMatch, setSelectedMatch] = useState("m1");
  const [selectedTime, setSelectedTime] = useState("10:00 AM");

  const matchingOptions = [
    { id: "m1", name: "Sarah J.", skill: "Advanced React", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTucLb8QskAyrGRr9oJEZAUUV1bh1wWuICevfO8A3ckZr91OgC5ctoBi5VZigtY01oC54UBCy4UBMuWqEDoACF-2LCxHRkfEgfHZ4zrGq5PxXSfX0VC0xNzIAQdFjrEyqbfLP1fY9_W0Ukkt-Ge7zrpSd0fZJebhx3sTS88GpT6oFibce_uJdyDaor2jSKlLu9c25YsUrJRlWhPOetBIHDxBvH9ChqgGBUXVB3HeXpQ9WrpblWC_F41ZLS8o", category: "STEM" as const },
    { id: "m2", name: "David M.", skill: "Graphic Design", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGPMrifGIrlwk67YjlJk_ikYvACvria0h9DTlFLBeApaVhmOY_BPU47WvOTOJcUiJ0QwKiTeENABlAKcyayr8fGLDWYuruXwKlrQX-CcFUMRhsmHdZdtFkvCunDL2XvJTB8jK7tFt6RRLDSwY4qzhphJFyS2alJXFfBCt2aN2SDvHvce5H7vZ94C0P8wAuu1ikJ6F_RrpDJ7AJoNlG_kZ-I3arY7L21STOOlF7gCB_5R43SWDwK_E1JJvg7XFxRKqh3jGZuNdcihQ", category: "Arts" as const },
    { id: "m3", name: "Emma R.", skill: "Calculus II", avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGgphO43kGEmQxsrWauoUPwUmLaDIcz1TtgubtSkcNUIUwY39f8ilk4NRIGVBo4lSKlxjjhwPqzyw8y5WpjbeA1VB-Texo7hko5FA4wJnCZpe8kCrnknKqcMgghP2cUvc454hbkudfMc8ZyKSMW6ocK0jmulWdaPSEzTMbuOfutbyeVrrUAmUpGuFvoOWi0xOSx5FhhJPLvIbeoip1fj3cas9o8tndHTAj1Y0dNRCExUQX6kaB74nu6UGjQvZf4_GrhCXh6AdqpIM", category: "STEM" as const },
  ];

  const pendingRequests = bookings.filter((b) => b.status === "pending");
  const acceptedSessions = bookings.filter((b) => b.status === "accepted");

  // Calendar Calculation Helpers
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentMonthName = monthNames[currentDate.getMonth()];
  const currentYear = currentDate.getFullYear();

  const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate();
  const startOffset = new Date(currentYear, currentDate.getMonth(), 1).getDay();

  const calendarCells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) {
    calendarCells.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    calendarCells.push(i);
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    setSelectedDay(null); // Reset selected cell
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    setSelectedDay(null); // Reset selected cell
  };

  // Dynamic booking verification to draw dots
  const hasSession = (day: number) => {
    const monthAbbr = currentMonthName.substring(0, 3).toLowerCase();
    
    // Static showcase dates for demonstration
    if (currentMonthName === "October" && currentYear === 2026) {
      if (day === 3 || day === 12 || day === 15) return true;
    }
    
    return bookings.some((b) => {
      const t = b.time.toLowerCase();
      return t.includes(monthAbbr) && (t.includes(` ${day},`) || t.includes(` ${day} `) || t.includes(` ${day}(`));
    });
  };

  const handleRequestSession = () => {
    if (selectedDay) {
      setShowModal(true);
    }
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay) return;

    const match = matchingOptions.find((m) => m.id === selectedMatch) || matchingOptions[0];
    const categoryText = match.category;
    const bgColors = {
      STEM: "bg-blue-100 text-blue-800",
      Arts: "bg-purple-100 text-purple-800",
      Language: "bg-orange-100 text-orange-800",
      Music: "bg-green-100 text-green-800"
    };

    addBooking({
      category: categoryText,
      subject: match.skill,
      time: `${currentMonthName.substring(0, 3)} ${selectedDay}, ${selectedTime} (${mode === "online" ? "Online" : "In-Person"})`,
      peer: match.name,
      avatar: match.avatar,
      bgColor: bgColors[categoryText] || "bg-slate-100 text-slate-800",
      textColor: categoryText === "STEM" ? "text-blue-800" : "text-purple-800",
    });

    setShowModal(false);
  };

  return (
    <DashboardLayout>
      <div className="flex-1 flex flex-col xl:flex-row gap-gutter h-full overflow-hidden text-left mt-4">
        
        {/* Calendar Area */}
        <div className="flex-grow flex flex-col glass-panel rounded-xl shadow-sm overflow-hidden bg-white">
          {/* Header */}
          <div className="p-stack-md border-b border-surface-container-highest flex justify-between items-center bg-surface-container-lowest/50 shrink-0">
            <h1 className="font-headline-md text-headline-md font-bold text-on-surface">Schedule Session</h1>
            <div className="flex bg-slate-100 rounded-lg p-1">
              <button
                onClick={() => setMode("online")}
                className={`px-4 py-1.5 rounded-md font-label-md text-label-md transition-colors cursor-pointer ${
                  mode === "online" ? "bg-white shadow-sm text-primary font-bold" : "text-on-surface-variant hover:bg-white/50"
                }`}
              >
                Online
              </button>
              <button
                onClick={() => setMode("offline")}
                className={`px-4 py-1.5 rounded-md font-label-md text-label-md transition-colors cursor-pointer ${
                  mode === "offline" ? "bg-white shadow-sm text-primary font-bold" : "text-on-surface-variant hover:bg-white/50"
                }`}
              >
                Offline
              </button>
            </div>
          </div>
          
          {/* Calendar Grid */}
          <div className="flex-1 p-stack-lg flex flex-col overflow-y-auto">
            {/* Month Nav */}
            <div className="flex justify-between items-center mb-stack-md">
              <h2 className="font-headline-lg text-headline-lg text-on-surface font-semibold">
                {currentMonthName} {currentYear}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={handlePrevMonth}
                  className="p-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors text-on-surface cursor-pointer flex items-center justify-center"
                >
                  <span className="material-symbols-outlined block">chevron_left</span>
                </button>
                <button
                  onClick={handleNextMonth}
                  className="p-2 rounded-full border border-outline-variant hover:bg-surface-variant transition-colors text-on-surface cursor-pointer flex items-center justify-center"
                >
                  <span className="material-symbols-outlined block">chevron_right</span>
                </button>
              </div>
            </div>
            
            {/* Days of Week Headers */}
            <div className="grid grid-cols-7 gap-2 mb-2">
              {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                <div key={day} className="text-center font-caption text-caption text-on-surface-variant uppercase font-semibold">
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar Cells Grid */}
            <div className="grid grid-cols-7 gap-1 md:gap-2 flex-grow auto-rows-fr">
              {calendarCells.map((cellValue, idx) => {
                if (cellValue === null) {
                  return <div key={`empty-${idx}`} className="aspect-square rounded-lg border border-transparent"></div>;
                }
                
                const isSelected = selectedDay === cellValue;
                const activeSession = hasSession(cellValue);
                
                return (
                  <div
                    key={`day-${cellValue}`}
                    onClick={() => setSelectedDay(cellValue)}
                    className={`aspect-square rounded-lg border p-1 md:p-2 flex flex-col items-center justify-center transition-all cursor-pointer relative hover:border-primary hover:shadow-sm ${
                      isSelected
                        ? "border-2 border-primary bg-primary-container/10 font-bold shadow-md scale-102"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <span className={`font-body-md text-xs sm:text-sm md:text-base ${isSelected ? "text-primary font-bold" : "text-on-surface"}`}>
                      {cellValue}
                    </span>
                    {activeSession && (
                      <div className="absolute bottom-1 md:bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-secondary"></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Action Area */}
          <div className="p-stack-md border-t border-surface-container-highest bg-surface-container-lowest/50 flex justify-end shrink-0">
            <button
              onClick={handleRequestSession}
              disabled={!selectedDay}
              className="bg-primary text-on-primary font-label-md text-label-md py-3 px-6 rounded-xl shadow-[0px_10px_30px_rgba(45,91,255,0.08)] hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Book Session
              <span className="material-symbols-outlined block" style={{ fontVariationSettings: "'FILL' 1" }}>
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        {/* Right Sidebar: Activity List */}
        <aside className="hidden xl:flex flex-col w-80 glass-panel rounded-xl shadow-sm overflow-hidden shrink-0 bg-white border border-slate-200">
          <div className="p-stack-md border-b border-surface-container-highest bg-surface-container-lowest/50 text-left">
            <h2 className="font-headline-md text-headline-md font-bold text-on-surface">Session Activity</h2>
          </div>
          
          <div className="flex-grow overflow-y-auto p-stack-md flex flex-col gap-stack-lg text-left">
            
            {/* Pending Section */}
            <div>
              <h3 className="font-label-md text-label-md text-on-surface-variant mb-stack-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-ping"></span>
                Pending Requests ({pendingRequests.length})
              </h3>
              
              <div className="flex flex-col gap-stack-sm">
                {pendingRequests.map((req) => (
                  <div key={req.id} className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm hover:shadow-md transition-all cursor-pointer animate-[fadeIn_0.4s]">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`${req.bgColor} font-caption text-caption px-2 py-0.5 rounded-md font-semibold`}>
                        {req.category}
                      </span>
                      <span className="font-caption text-caption text-on-surface-variant text-[10px]">{req.time.split(" (")[0]}</span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface font-semibold mb-1 truncate">{req.subject}</p>
                    <div className="flex items-center gap-2">
                      <img alt={req.peer} className="w-6 h-6 rounded-full object-cover border border-outline-variant" src={req.avatar} />
                      <span className="font-caption text-caption text-on-surface-variant">with {req.peer}</span>
                    </div>
                  </div>
                ))}
                {pendingRequests.length === 0 && (
                  <p className="text-xs text-on-surface-variant italic text-center py-4">No pending requests</p>
                )}
              </div>
            </div>

            {/* Accepted Section */}
            <div>
              <h3 className="font-label-md text-label-md text-on-surface-variant mb-stack-sm flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#10b981]"></span>
                Accepted Sessions ({acceptedSessions.length})
              </h3>
              
              <div className="flex flex-col gap-stack-sm">
                {acceptedSessions.map((session) => (
                  <div key={session.id} className="bg-white rounded-xl border border-slate-200 p-3 shadow-sm hover:shadow-md transition-all cursor-pointer animate-[fadeIn_0.4s]">
                    <div className="flex justify-between items-start mb-2">
                      <span className={`${session.bgColor} font-caption text-caption px-2 py-0.5 rounded-md font-semibold`}>
                        {session.category}
                      </span>
                      <span className="font-caption text-caption text-on-surface-variant text-[10px]">{session.time.split(" (")[0]}</span>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface font-semibold mb-1 truncate">{session.subject}</p>
                    <div className="flex items-center gap-2">
                      <img alt={session.peer} className="w-6 h-6 rounded-full object-cover border border-outline-variant" src={session.avatar} />
                      <span className="font-caption text-caption text-on-surface-variant">with {session.peer}</span>
                    </div>
                  </div>
                ))}
                {acceptedSessions.length === 0 && (
                  <p className="text-xs text-on-surface-variant italic text-center py-4">No accepted sessions</p>
                )}
              </div>
            </div>

          </div>
        </aside>
      </div>

      {/* Booking Form Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-[fadeIn_0.2s]">
          <div className="bg-white dark:bg-on-surface rounded-2xl max-w-md w-full p-stack-lg text-left shadow-2xl relative border border-slate-200 transform scale-100 transition-all duration-300">
            <h3 className="font-headline-md text-headline-md font-bold mb-4 text-on-surface">Book Swap Session</h3>
            <p className="text-on-surface-variant font-body-md text-sm mb-6">
              Configure details for your session on **{currentMonthName} {selectedDay}, {currentYear}** ({mode === "online" ? "Online" : "In-Person"}).
            </p>
            
            <form onSubmit={handleConfirmBooking} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1">Select Study Partner &amp; Subject</label>
                <select
                  value={selectedMatch}
                  onChange={(e) => setSelectedMatch(e.target.value)}
                  className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none"
                >
                  {matchingOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.name} — {opt.skill}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-on-surface-variant mb-1">Select Time Slot</label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none"
                >
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:30 AM">11:30 AM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                  <option value="6:00 PM">6:00 PM</option>
                </select>
              </div>

              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-slate-100 text-on-surface py-3 rounded-xl font-label-md text-label-md hover:bg-slate-200 active:scale-95 transition-all cursor-pointer text-center"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-primary text-on-primary font-label-md text-label-md py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">check_circle</span>
                  Confirm Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
