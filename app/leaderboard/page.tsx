"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

interface LeaderboardUser {
  rank: number;
  name: string;
  avatar: string;
  category: string;
  points: number;
  badges: string[];
  catColor: string;
}

export default function LeaderboardPage() {
  const [tab, setTab] = useState<"weekly" | "alltime">("weekly");

  const weeklyData: LeaderboardUser[] = [
    {
      rank: 4,
      name: "Emily R.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuABPhX26BvVYQFVmba0-BAtrPNDs775Ka_CW7kl9eCrEn8H4QEkV5DM1uCxwly33JdvStW2Yg31HwirI0vOkb2MIOfy5w0VSzJNq9YAIvr39yzGtNWZ1m5nlzTXBnaJP94O7sqNVOpi4jL1z-Hc7Ap9N6mZbqT62Ef8Bu4mrTXlKmSLZLOa1F9Eu_emY3kY9YilrjEnFm3m3-DAq0mh87L4uhA8UeREIdYR9KC4vL_VnfxWDtve2iwRkwZVerTJtKFocSWW3hV4lTc",
      category: "STEM",
      points: 980,
      badges: ["local_fire_department", "star"],
      catColor: "bg-blue-100 text-blue-800",
    },
    {
      rank: 5,
      name: "Michael T.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUZtv8htV2Jj8jTsqBsg6Izi7bZhbo0waUq4nMRnypThENbbsoHBOFXADtG2PcF1sPME6bdu8xPRBVwsr2vBjBERAKLZgNa733r8VBHeYAG5QjUNO-oYAN9GUwVjfxzSVy9_OwlDsOdXtgT5_xIbSiboT4dP1F-T4SSmS0gmudGzZDDtLx0oXn-GW8---ywx7McQkxHi_iazRpqlrTcFB33nuJHPceikSlNwLr14IKrpTN_x3tZRJt8eMapNHdOf9FSTECOtE73Ew",
      category: "Arts",
      points: 910,
      badges: ["verified"],
      catColor: "bg-purple-100 text-purple-800",
    },
    {
      rank: 6,
      name: "David W.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZnMilIdjB5VBUOIqYOL-UaTCvKvsyjQmqAW6tRSyAiwtuQLQ5I9PtB82FLFIePxqmskhvwPcmJZP1llyY3piu2d_Aoii035ZyyWUufet7BU8K5ucP6q9DRrJWEaX0vanYjx1G7g71frWGJKXqSUpAAnB5u9cSd20XkXaoGI4w-KqAKjFqutsV_TEnc72XZ4R8QAMETs3SgURvbAUg5URsBa_7ajMLA2TjQ4eJCqXcy8B2yZBBVBYnqmEs101j3L-90eG7jiUm0IU",
      category: "Languages",
      points: 850,
      badges: ["bolt"],
      catColor: "bg-green-100 text-green-800",
    },
  ];

  const alltimeData: LeaderboardUser[] = [
    {
      rank: 4,
      name: "Emily R.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuABPhX26BvVYQFVmba0-BAtrPNDs775Ka_CW7kl9eCrEn8H4QEkV5DM1uCxwly33JdvStW2Yg31HwirI0vOkb2MIOfy5w0VSzJNq9YAIvr39yzGtNWZ1m5nlzTXBnaJP94O7sqNVOpi4jL1z-Hc7Ap9N6mZbqT62Ef8Bu4mrTXlKmSLZLOa1F9Eu_emY3kY9YilrjEnFm3m3-DAq0mh87L4uhA8UeREIdYR9KC4vL_VnfxWDtve2iwRkwZVerTJtKFocSWW3hV4lTc",
      category: "STEM",
      points: 9840,
      badges: ["local_fire_department", "star", "workspace_premium"],
      catColor: "bg-blue-100 text-blue-800",
    },
    {
      rank: 5,
      name: "David W.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDZnMilIdjB5VBUOIqYOL-UaTCvKvsyjQmqAW6tRSyAiwtuQLQ5I9PtB82FLFIePxqmskhvwPcmJZP1llyY3piu2d_Aoii035ZyyWUufet7BU8K5ucP6q9DRrJWEaX0vanYjx1G7g71frWGJKXqSUpAAnB5u9cSd20XkXaoGI4w-KqAKjFqutsV_TEnc72XZ4R8QAMETs3SgURvbAUg5URsBa_7ajMLA2TjQ4eJCqXcy8B2yZBBVBYnqmEs101j3L-90eG7jiUm0IU",
      category: "Languages",
      points: 8750,
      badges: ["bolt", "verified"],
      catColor: "bg-green-100 text-green-800",
    },
    {
      rank: 6,
      name: "Michael T.",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCUZtv8htV2Jj8jTsqBsg6Izi7bZhbo0waUq4nMRnypThENbbsoHBOFXADtG2PcF1sPME6bdu8xPRBVwsr2vBjBERAKLZgNa733r8VBHeYAG5QjUNO-oYAN9GUwVjfxzSVy9_OwlDsOdXtgT5_xIbSiboT4dP1F-T4SSmS0gmudGzZDDtLx0oXn-GW8---ywx7McQkxHi_iazRpqlrTcFB33nuJHPceikSlNwLr14IKrpTN_x3tZRJt8eMapNHdOf9FSTECOtE73Ew",
      category: "Arts",
      points: 7910,
      badges: ["verified"],
      catColor: "bg-purple-100 text-purple-800",
    },
  ];

  const currentList = tab === "weekly" ? weeklyData : alltimeData;

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto px-1 py-1 md:py-2 text-left mt-4 pb-20">
        
        {/* Title */}
        <div className="text-center mb-stack-md">
          <h1 className="font-display-lg text-display-lg lg:text-[48px] text-[32px] font-extrabold text-on-surface mb-stack-sm text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            SkillSwap Champions
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            See who is leading the community this week. Learn, teach, and climb the ranks.
          </p>
        </div>

        {/* Podium Pedestal Section */}
        <section className="flex justify-center items-end gap-2 md:gap-stack-md mt-stack-lg min-h-[300px] shrink-0">
          
          {/* Rank 2 */}
          <div className="flex flex-col items-center w-28 md:w-40 champion-shadow glass-panel rounded-t-2xl pb-4 pt-6 px-2 relative hover:-translate-y-2 transition-transform duration-300 bg-white">
            <div className="absolute -top-4 bg-white rounded-full p-1 shadow-sm border border-slate-200 z-10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white font-bold font-label-md">2</div>
            </div>
            <img
              alt="Rank 2"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-slate-300 mb-stack-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAJde7Ox7tG1QUxIDr7jU9kVbr-XmHxOw7I4oN8DeVMNaI1h-MjXsc6AfEO-IJWB865wz41CBVdRNrVZJGvMNN2eNy0RM0ZMg7QWU0sdfLo6RaAgiHybUmeTcL12UFY53SAaAfHCfxcLJLeq3DxIPO7gHPbKj35JDy2qHHiNCgg3XXE5Qni8xPuAEL3-2BgX55_n0aQYQNCbf0uoztWpO3v5wbDiU0BVO7kIYbc73IwFBTWZkIDobEO2BuD40yiwq3fsF_cnbPVDq8"
            />
            <span className="font-label-md text-label-md text-on-surface text-center truncate w-full font-semibold">Alex M.</span>
            <span className="font-caption text-caption text-primary font-bold mt-1">
              {tab === "weekly" ? "1,240 pts" : "7,940 pts"}
            </span>
            <div className="h-24 md:h-32 w-full bg-slate-100 rounded-t-xl mt-4 border-t-2 border-slate-300"></div>
          </div>

          {/* Rank 1 */}
          <div className="flex flex-col items-center w-32 md:w-48 champion-shadow glass-panel rounded-t-2xl pb-4 pt-8 px-2 relative z-10 hover:-translate-y-2 transition-transform duration-300 bg-white">
            <div className="absolute -top-6 bg-white rounded-full p-1 shadow-md border border-slate-200 z-10">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-white font-bold font-headline-md">1</div>
            </div>
            <img
              alt="Rank 1"
              className="w-20 h-20 md:w-28 md:h-28 rounded-full object-cover border-4 border-yellow-400 mb-stack-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC66ihNkV8Ko8TjNBC-1PF57jddij3tEI5q8mtDochGGPa9LH1FTDXsWJ9mH9936_lPIWkdpmOzo1skHdqVKiWaceu1-3y_egpUiRzlwehU52Tm0onMDDEHI7sz_Yu38hsv0uiIAHjVuzfFdBqW_m-xwketeXrnmBF9hTsXry9EBt-qyF5qjghF6sIcnFuzVifS-_jICSOhPr6R2GV89gsjK_7bXLYnrFgpnFr_82pqg9_clFc57TDdeiAg-NODuxoDtPzg6PpdJow"
            />
            <span className="font-label-md text-label-md text-on-surface text-center truncate w-full font-bold text-lg">Sarah K.</span>
            <span className="font-caption text-caption text-primary font-bold mt-1 text-base">
              {tab === "weekly" ? "1,580 pts" : "12,180 pts"}
            </span>
            <div className="h-32 md:h-40 w-full bg-yellow-100/30 rounded-t-xl mt-4 border-t-2 border-yellow-400"></div>
          </div>

          {/* Rank 3 */}
          <div className="flex flex-col items-center w-28 md:w-40 champion-shadow glass-panel rounded-t-2xl pb-4 pt-6 px-2 relative hover:-translate-y-2 transition-transform duration-300 bg-white">
            <div className="absolute -top-4 bg-white rounded-full p-1 shadow-sm border border-slate-200 z-10">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-600 to-amber-700 flex items-center justify-center text-white font-bold font-label-md">3</div>
            </div>
            <img
              alt="Rank 3"
              className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-4 border-amber-600 mb-stack-sm"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVzjuWAtEDWXfRAw7KfxRU5hMyGrBt7owlzgLGwpv2M72FY7eBGy_2i2YMlUBvMW5FgUSoRcJb_LTTmgd3QIqW0SQ01W8ptPrFK2hvQb19TE-uYoCriQk8C55e9wScgB4OOsBq0gzDW-nO9qk5Cjh1GNrYyWs4X4fRM4pFjDGk_qnFCrk15itEKEqFwWxZWuk6btaMB5ThOnXm5bUtQ1zgGtyJBS8RuBNNFbgQyrNVsE5966doknlvLLhnfm85ElN4ASUk9mf0Wc4"
            />
            <span className="font-label-md text-label-md text-on-surface text-center truncate w-full font-semibold">Jamie L.</span>
            <span className="font-caption text-caption text-primary font-bold mt-1">
              {tab === "weekly" ? "1,120 pts" : "6,850 pts"}
            </span>
            <div className="h-20 md:h-24 w-full bg-amber-100/30 rounded-t-xl mt-4 border-t-2 border-amber-600"></div>
          </div>
        </section>

        {/* Tabs & Table Section */}
        <section className="glass-panel rounded-2xl p-stack-md md:p-gutter bg-white shadow-sm mt-stack-md">
          <div className="flex gap-4 mb-stack-lg border-b border-slate-200">
            <button
              onClick={() => setTab("weekly")}
              className={`px-4 py-2 font-label-md text-label-md whitespace-nowrap cursor-pointer transition-all ${
                tab === "weekly" ? "text-primary border-b-2 border-primary font-bold" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setTab("alltime")}
              className={`px-4 py-2 font-label-md text-label-md whitespace-nowrap cursor-pointer transition-all ${
                tab === "alltime" ? "text-primary border-b-2 border-primary font-bold" : "text-on-surface-variant hover:text-primary"
              }`}
            >
              All Time
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-on-surface-variant font-label-md text-label-md border-b border-slate-200 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4 w-16 text-center">Rank</th>
                  <th className="py-3 px-4">Student</th>
                  <th className="py-3 px-4 hidden md:table-cell">Top Category</th>
                  <th className="py-3 px-4 text-right">Points</th>
                  <th className="py-3 px-4 text-right">Badges</th>
                </tr>
              </thead>
              <tbody className="font-body-md text-body-md text-on-surface">
                {currentList.map((user) => (
                  <tr key={user.name} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <td className="py-4 px-4 text-center font-bold text-on-surface-variant">{user.rank}</td>
                    <td className="py-4 px-4 flex items-center gap-3">
                      <img alt={user.name} className="w-8 h-8 rounded-full object-cover shrink-0" src={user.avatar} />
                      <span className="font-label-md font-semibold">{user.name}</span>
                    </td>
                    <td className="py-4 px-4 hidden md:table-cell">
                      <span className={`${user.catColor} text-xs px-2 py-0.5 rounded-full font-label-md font-bold`}>
                        {user.category}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-bold text-primary">{user.points.toLocaleString()}</td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex justify-end gap-1 text-sm">
                        {user.badges.map((badge) => (
                          <span
                            key={badge}
                            className={`material-symbols-outlined ${
                              badge === "local_fire_department"
                                ? "text-orange-500"
                                : badge === "star"
                                ? "text-yellow-500"
                                : badge === "verified"
                                ? "text-blue-500"
                                : "text-purple-500"
                            }`}
                            style={{ fontVariationSettings: "'FILL' 1" }}
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </div>
    </DashboardLayout>
  );
}
