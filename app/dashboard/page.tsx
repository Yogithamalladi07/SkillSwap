"use client";

import { useState } from "react";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";

interface Match {
  id: string;
  name: string;
  avatar: string;
  skill: string;
  needs: string;
  verified: boolean;
  status: "idle" | "requested";
}

export default function DashboardPage() {
  const [matches, setMatches] = useState<Match[]>([
    {
      id: "1",
      name: "Sarah J.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTucLb8QskAyrGRr9oJEZAUUV1bh1wWuICevfO8A3ckZr91OgC5ctoBi5VZigtY01oC54UBCy4UBMuWqEDoACF-2LCxHRkfEgfHZ4zrGq5PxXSfX0VC0xNzIAQdFjrEyqbfLP1fY9_W0Ukkt-Ge7zrpSd0fZJebhx3sTS88GpT6oFibce_uJdyDaor2jSKlLu9c25YsUrJRlWhPOetBIHDxBvH9ChqgGBUXVB3HeXpQ9WrpblWC_F41ZLS8o",
      skill: "Advanced React",
      needs: "Spanish Conv.",
      verified: true,
      status: "idle",
    },
    {
      id: "2",
      name: "David M.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCGPMrifGIrlwk67YjlJk_ikYvACvria0h9DTlFLBeApaVhmOY_BPU47WvOTOJcUiJ0QwKiTeENABlAKcyayr8fGLDWYuruXwKlrQX-CcFUMRhsmHdZdtFkvCunDL2XvJTB8jK7tFt6RRLDSwY4qzhphJFyS2alJXFfBCt2aN2SDvHvce5H7vZ94C0P8wAuu1ikJ6F_RrpDJ7AJoNlG_kZ-I3arY7L21STOOlF7gCB_5R43SWDwK_E1JJvg7XFxRKqh3jGZuNdcihQ",
      skill: "Graphic Design",
      needs: "Python Basics",
      verified: true,
      status: "idle",
    },
    {
      id: "3",
      name: "Emma R.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGgphO43kGEmQxsrWauoUPwUmLaDIcz1TtgubtSkcNUIUwY39f8ilk4NRIGVBo4lSKlxjjhwPqzyw8y5WpjbeA1VB-Texo7hko5FA4wJnCZpe8kCrnknKqcMgghP2cUvc454hbkudfMc8ZyKSMW6ocK0jmulWdaPSEzTMbuOfutbyeVrrUAmUpGuFvoOWi0xOSx5FhhJPLvIbeoip1fj3cas9o8tndHTAj1Y0dNRCExUQX6kaB74nu6UGjQvZf4_GrhCXh6AdqpIM",
      skill: "Calculus II",
      needs: "Creative Writing",
      verified: true,
      status: "idle",
    },
  ]);

  const handleRequestSwap = (id: string) => {
    setMatches(
      matches.map((match) =>
        match.id === id
          ? { ...match, status: match.status === "idle" ? "requested" : "idle" }
          : match
      )
    );
  };

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto px-1 py-1 md:py-2">
        {/* Welcome & Stats Banner */}
        <div className="glass-panel rounded-xl p-stack-lg mb-stack-lg bg-gradient-to-br from-surface-container-low to-surface flex flex-col md:flex-row justify-between items-center gap-stack-md relative overflow-hidden text-left">
          <div className="absolute -right-20 -top-20 w-64 h-64 bg-primary-fixed-dim rounded-full blur-3xl opacity-30"></div>
          <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary-fixed-dim rounded-full blur-3xl opacity-30"></div>
          
          <div className="relative z-10 w-full md:w-auto">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-unit">Ready to learn, Alex?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">You have 3 active swaps this week.</p>
          </div>
          
          <div className="flex gap-stack-md relative z-10 w-full md:w-auto overflow-x-auto hide-scrollbar">
            <div className="bg-surface rounded-lg p-stack-sm min-w-[120px] shadow-sm flex-shrink-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">schedule</span>
                <span className="font-caption text-caption text-on-surface-variant">Hours Taught</span>
              </div>
              <div className="font-headline-md text-headline-md text-on-surface">24.5</div>
            </div>
            
            <div className="bg-surface rounded-lg p-stack-sm min-w-[120px] shadow-sm flex-shrink-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-secondary text-sm">school</span>
                <span className="font-caption text-caption text-on-surface-variant">Hours Learned</span>
              </div>
              <div className="font-headline-md text-headline-md text-on-surface">18.0</div>
            </div>
            
            <div className="bg-surface rounded-lg p-stack-sm min-w-[120px] shadow-sm flex-shrink-0 border-2 border-primary-fixed">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-primary text-sm">toll</span>
                <span className="font-caption text-caption text-on-surface-variant">Credit Balance</span>
              </div>
              <div className="font-headline-md text-headline-md text-primary">120</div>
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter">
          
          {/* Left/Center Column */}
          <div className="xl:col-span-2 flex flex-col gap-stack-lg">
            
            {/* Recommended Matches */}
            <section className="text-left">
              <div className="flex justify-between items-end mb-stack-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Recommended Matches</h3>
                <Link href="/recommendations" className="font-label-md text-label-md text-primary hover:underline">
                  View all
                </Link>
              </div>
              
              <div className="flex gap-stack-md overflow-x-auto hide-scrollbar pb-stack-sm">
                {matches.map((match) => (
                  <div
                    key={match.id}
                    className="glass-panel rounded-xl min-w-[280px] p-stack-md flex-shrink-0 group hover:-translate-y-1 transition-transform duration-300 cursor-pointer bg-white"
                  >
                    <div className="h-24 rounded-lg bg-surface-container-high mb-stack-sm relative overflow-hidden flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-50 opacity-50"></div>
                      <span className="font-label-md text-label-md text-primary relative z-10 bg-surface px-3 py-1 rounded-full border border-primary-fixed">
                        {match.skill}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-3 mb-stack-sm">
                      <img
                        alt="Peer avatar"
                        className="w-12 h-12 rounded-full object-cover border-2 border-surface"
                        src={match.avatar}
                      />
                      <div>
                        <div className="font-label-md text-label-md text-on-surface flex items-center gap-1">
                          {match.name}
                          {match.verified && (
                            <span className="material-symbols-outlined text-primary text-[14px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                              verified
                            </span>
                          )}
                        </div>
                        <div className="font-caption text-caption text-on-surface-variant">Needs: {match.needs}</div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleRequestSwap(match.id)}
                      className={`w-full font-label-md text-label-md py-2 rounded-lg transition-colors cursor-pointer ${
                        match.status === "requested"
                          ? "bg-secondary text-white hover:opacity-90"
                          : "bg-surface-container hover:bg-primary-container hover:text-on-primary-container text-primary"
                      }`}
                    >
                      {match.status === "requested" ? "Request Pending" : "Request Swap"}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Skill Statistics (Bento style) */}
            <section className="text-left">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md">Skill Statistics</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-stack-md">
                
                {/* Chart Placeholder 1 */}
                <div className="glass-panel p-stack-md flex flex-col items-center justify-center min-h-[200px] bg-white">
                  <div className="w-32 h-32 rounded-full border-[16px] border-surface-container relative flex items-center justify-center mb-unit">
                    <div className="absolute inset-[-16px] rounded-full border-[16px] border-primary" style={{ clipPath: "polygon(50% 50%, 100% 0, 100% 100%, 0 100%, 0 0, 50% 0)" }}></div>
                    <div className="text-center">
                      <div className="font-headline-md text-headline-md text-on-surface">57%</div>
                      <div className="font-caption text-caption text-on-surface-variant">Taught</div>
                    </div>
                  </div>
                  <div className="font-label-md text-label-md text-on-surface-variant text-center">Teaching vs Learning Ratio</div>
                </div>
                
                {/* Bar Chart Placeholder */}
                <div className="glass-panel p-stack-md flex flex-col justify-end min-h-[200px] gap-2 bg-white text-left">
                  <div className="font-label-md text-label-md text-on-surface-variant mb-auto">Activity by Category</div>
                  <div className="flex items-end gap-3 h-32 w-full">
                    <div className="flex-grow bg-primary-fixed rounded-t-md h-[80%] relative group cursor-pointer hover:opacity-90">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-caption text-caption opacity-0 group-hover:opacity-100 transition-opacity">STEM</div>
                    </div>
                    <div className="flex-grow bg-secondary-fixed rounded-t-md h-[40%] relative group cursor-pointer hover:opacity-90">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-caption text-caption opacity-0 group-hover:opacity-100 transition-opacity">Arts</div>
                    </div>
                    <div className="flex-grow bg-surface-dim rounded-t-md h-[60%] relative group cursor-pointer hover:opacity-90">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-caption text-caption opacity-0 group-hover:opacity-100 transition-opacity">Lang</div>
                    </div>
                    <div className="flex-grow bg-tertiary-fixed rounded-t-md h-[30%] relative group cursor-pointer hover:opacity-90">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-caption text-caption opacity-0 group-hover:opacity-100 transition-opacity">Other</div>
                    </div>
                  </div>
                </div>
                
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-stack-lg text-left">
            
            {/* Upcoming Sessions */}
            <section className="glass-panel rounded-xl p-stack-md h-fit bg-white">
              <div className="flex justify-between items-center mb-stack-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Upcoming</h3>
                <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer">more_horiz</span>
              </div>
              <div className="flex flex-col gap-unit">
                
                {/* Session Item 1 */}
                <div className="p-3 rounded-lg border border-surface-container-high hover:bg-surface-container-low transition-colors flex gap-3 items-center">
                  <div className="bg-primary-container text-on-primary-container rounded-md w-12 h-12 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="font-caption text-caption font-bold">OCT</span>
                    <span className="font-label-md text-label-md font-bold">12</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-label-md text-label-md text-on-surface truncate">React Native Setup</div>
                    <div className="font-caption text-caption text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span> 10:00 AM - 11:30 AM
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></span>
                </div>
                
                {/* Session Item 2 */}
                <div className="p-3 rounded-lg border border-surface-container-high hover:bg-surface-container-low transition-colors flex gap-3 items-center">
                  <div className="bg-secondary-fixed text-on-secondary-container rounded-md w-12 h-12 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="font-caption text-caption font-bold">OCT</span>
                    <span className="font-label-md text-label-md font-bold">14</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-label-md text-label-md text-on-surface truncate">Conversational Spanish</div>
                    <div className="font-caption text-caption text-on-surface-variant flex items-center gap-1">
                      <span className="material-symbols-outlined text-[14px]">schedule</span> 2:00 PM - 3:00 PM
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-secondary flex-shrink-0"></span>
                </div>
                
                <Link href="/booking" className="w-full mt-2 text-center font-label-md text-label-md text-primary py-2 hover:bg-surface-container rounded-lg transition-colors block border border-transparent hover:border-primary-fixed">
                  View Calendar
                </Link>
              </div>
            </section>

            {/* Notifications Panel */}
            <section className="glass-panel rounded-xl p-stack-md h-fit bg-white">
              <div className="flex justify-between items-center mb-stack-md">
                <h3 className="font-headline-md text-headline-md text-on-surface">Notifications</h3>
                <span className="bg-error text-on-error rounded-full w-5 h-5 flex items-center justify-center font-caption text-[10px] font-bold">2</span>
              </div>
              <div className="flex flex-col gap-3">
                {/* Notification 1 */}
                <div className="flex gap-3 items-start group cursor-pointer">
                  <div className="bg-surface-container w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                    <span className="material-symbols-outlined text-[18px]">swap_horiz</span>
                  </div>
                  <div>
                    <div className="font-body-md text-body-md text-on-surface leading-tight mb-1">
                      <span className="font-bold">David M.</span> accepted your swap request for Python Basics.
                    </div>
                    <div className="font-caption text-caption text-on-surface-variant">2 hours ago</div>
                  </div>
                </div>
                
                <hr className="border-outline-variant opacity-50" />
                
                {/* Notification 2 */}
                <div className="flex gap-3 items-start group cursor-pointer">
                  <div className="bg-surface-container w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors">
                    <span className="material-symbols-outlined text-[18px]">workspace_premium</span>
                  </div>
                  <div>
                    <div className="font-body-md text-body-md text-on-surface leading-tight mb-1">
                      You earned the <span className="font-bold">Top Teacher</span> badge for STEM category!
                    </div>
                    <div className="font-caption text-caption text-on-surface-variant">Yesterday</div>
                  </div>
                </div>
              </div>
            </section>
            
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
