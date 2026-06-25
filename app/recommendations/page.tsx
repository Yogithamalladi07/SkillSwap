"use client";

import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";

interface MatchItem {
  id: string;
  name: string;
  major: string;
  year: string;
  avatar: string;
  matchPercentage: number;
  online: boolean;
  offers: string;
  wants: string;
  reason: string;
  status: "idle" | "requested";
  bookmarked: boolean;
}

export default function RecommendationsPage() {
  const [matches, setMatches] = useState<MatchItem[]>([
    {
      id: "m1",
      name: "Sarah J.",
      major: "Computer Science",
      year: "Junior",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuC7uviDDym3l9KgxnEjzcr8_M7E6gbGkCtZOh9ihqbn5iR0QVkP_I7eTl-m6REOr_rFSg5K1TgQGLoiaoVVhXd-BsscITivoazm6k4vMYnUTIsl6Xuh1xmdb2G-AJcMXenDK4suD95R65w3NajXqWffVqPbycDEyYjZ00WpkFuuazPC3fa8rjyKxcwiyJAHLaBNISHwKNfEAUvdLxFU_HLU3mpypH5dc7qaweGQlDIJHrk_kQCAYHt6s6xkY7Y_WWfc3_DU3F05TmU",
      matchPercentage: 98,
      online: true,
      offers: "React",
      wants: "Spanish",
      reason: "Sarah is highly rated in React development and is actively looking to improve her conversational Spanish for an upcoming study abroad trip. Your schedules align perfectly on Tuesday evenings.",
      status: "idle",
      bookmarked: false,
    },
    {
      id: "m2",
      name: "David L.",
      major: "Design",
      year: "Senior",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqU7xVsoIIb4sxevfwOpr6vOFZy9a5VRXZoTDbfi0ZHLOMpFm3hi9Z8YpwsLCQOBki36KvsBOFUpYIH1TOt6dfNdJd4oyc49nfRlfjhBavo0HeykysnzOrbQbj6OdukpGNLvBmurVczolysohCx5yAG_-SS5QIw_jw-gtyaRvoaa4vyOBvushDSO-AcmZNlJfsbox8A3RM9DYClphT98QRthKG3X_9v9YOVZNq4iGQ2bknNpJXl6CiwuWLGOeTYXfMZJ5RrCKJobo",
      matchPercentage: 92,
      online: false,
      offers: "UI/UX",
      wants: "Python",
      reason: "David needs help with basic Python scripting for his interactive design projects. He has extensive experience in Figma, matching your goal to learn UI prototyping.",
      status: "idle",
      bookmarked: false,
    },
    {
      id: "m3",
      name: "Emily R.",
      major: "Business",
      year: "Grad",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD5t8PwnlP8OuXBFFrfarW-pj5D0SGqCiuQ-X3sC3gS2jGaTvat8YvtPDbR--kIr9PGSqhvr8SAweOud6vyP2OdUO4QX9QXyLjFLHj4iqBeCAaHMDD__eZPKNWJ2HiYHTa2koUlSy3GHV78V2rohjzL8Rw8iyo8ilaoplJHLnbwwfRIqHY059DQG8_Fhur9CM_quE2tlZEu8m9GvX64_5LoRmIUWUGdOJaIk852uABY6otgOiJm1eUISegNFjX1DZ31NNfl_UQS2cg",
      matchPercentage: 88,
      online: true,
      offers: "Marketing",
      wants: "Web Dev",
      reason: "Emily is launching a startup project and needs front-end web development skills. In return, she can provide expert-level coaching on digital marketing strategies.",
      status: "idle",
      bookmarked: false,
    },
  ]);

  const handleConnect = (id: string) => {
    setMatches(
      matches.map((m) =>
        m.id === id ? { ...m, status: m.status === "idle" ? "requested" : "idle" } : m
      )
    );
  };

  const handleBookmark = (id: string) => {
    setMatches(
      matches.map((m) => (m.id === id ? { ...m, bookmarked: !m.bookmarked } : m))
    );
  };

  return (
    <DashboardLayout>
      <div className="flex-1 overflow-y-auto px-1 py-1 md:py-2 text-left mt-4 pb-20">
        
        {/* Header Title */}
        <div className="mb-stack-lg">
          <h1 className="font-display-lg text-display-lg font-extrabold text-on-surface mb-2">
            AI-Powered Matches for You
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            We've analyzed your skills and learning goals to find these perfect swap partners.
          </p>
        </div>

        {/* Matches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-gutter">
          {matches.map((match) => (
            <div
              key={match.id}
              className="glass-panel rounded-2xl p-stack-md flex flex-col gap-4 relative overflow-hidden group transition-all duration-300 hover:-translate-y-1 hover:shadow-xl cursor-pointer bg-white"
            >
              
              {/* Match Score Badge */}
              <div className="absolute top-0 right-0 bg-primary-container text-on-primary-container px-3 py-1 rounded-bl-xl font-label-md text-label-md flex items-center gap-1 z-10 font-bold">
                <span className="material-symbols-outlined text-sm">psychology</span>
                {match.matchPercentage}% Match
              </div>

              {/* Profile Card Header */}
              <div className="flex items-start gap-4 z-10 text-left mt-2">
                <div className="relative shrink-0">
                  <img alt={match.name} className="w-20 h-20 rounded-xl object-cover shadow-sm" src={match.avatar} />
                  {match.online && (
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                
                <div className="min-w-0">
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold truncate">{match.name}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant text-sm truncate">{match.major}, {match.year}</p>
                  
                  <div className="flex gap-2 mt-2 flex-wrap">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded-md font-caption text-[11px] border border-slate-200">
                      Offers: {match.offers}
                    </span>
                    <span className="px-2 py-0.5 bg-secondary-fixed text-on-secondary-fixed rounded-md font-caption text-[11px] border border-secondary-fixed/50">
                      Wants: {match.wants}
                    </span>
                  </div>
                </div>
              </div>

              {/* Matching Explanation */}
              <div className="bg-slate-50 rounded-xl p-3 z-10 text-left">
                <p className="font-caption text-caption text-primary uppercase tracking-wider mb-1 font-bold text-[10px]">Why we matched you</p>
                <p className="font-body-md text-body-md text-on-surface text-xs leading-relaxed">
                  {match.reason}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-auto z-10">
                <button
                  onClick={() => handleConnect(match.id)}
                  className={`flex-1 font-label-md text-label-md py-3 rounded-xl transition-all flex justify-center items-center gap-2 cursor-pointer ${
                    match.status === "requested"
                      ? "bg-secondary text-white hover:opacity-90"
                      : "bg-primary text-on-primary hover:bg-primary/95 shadow-md"
                  }`}
                >
                  {match.status === "requested" ? (
                    <>
                      Request Sent
                      <span className="material-symbols-outlined text-sm font-bold">done</span>
                    </>
                  ) : (
                    <>
                      Connect
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={() => handleBookmark(match.id)}
                  className={`p-3 border-2 rounded-xl transition-colors flex justify-center items-center cursor-pointer ${
                    match.bookmarked
                      ? "border-primary bg-primary-container/10 text-primary"
                      : "border-slate-200 text-on-surface-variant hover:bg-slate-50"
                  }`}
                  type="button"
                >
                  <span className="material-symbols-outlined" style={match.bookmarked ? { fontVariationSettings: "'FILL' 1" } : undefined}>
                    {match.bookmarked ? "bookmark" : "bookmark_border"}
                  </span>
                </button>
              </div>

              {/* Decorative Background Blob */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl z-0 pointer-events-none"></div>
            </div>
          ))}
        </div>

      </div>
    </DashboardLayout>
  );
}
