"use client";

import Link from "next/link";
import { useState } from "react";

export default function LandingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showNotifications, setShowNotifications] = useState(false);

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
      {/* TopNavBar */}
      <nav className="fixed top-0 w-full z-50 bg-surface/70 backdrop-blur-xl dark:bg-on-surface/70 border-b border-white/20 shadow-[0px_10px_30px_rgba(45,91,255,0.08)]">
        <div className="flex justify-between items-center px-margin-desktop h-20 w-full max-w-container-max mx-auto md:px-margin-mobile">
          {/* Brand Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="font-display-lg text-display-lg font-extrabold text-primary dark:text-primary-fixed md:text-headline-lg-mobile md:font-headline-lg-mobile">
              SkillSwap
            </Link>
          </div>
          
          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-gutter">
            <Link href="/skills" className="text-on-surface-variant dark:text-surface-variant hover:text-primary font-body-md text-body-md hover:opacity-80 transition-all duration-300">
              Browse
            </Link>
            <Link href="/booking" className="text-on-surface-variant dark:text-surface-variant hover:text-primary font-body-md text-body-md hover:opacity-80 transition-all duration-300">
              Swap
            </Link>
            <Link href="/leaderboard" className="text-on-surface-variant dark:text-surface-variant hover:text-primary font-body-md text-body-md hover:opacity-80 transition-all duration-300">
              Community
            </Link>
          </div>

          {/* Actions & Search */}
          <div className="flex items-center gap-stack-md">
            <div className="hidden lg:flex items-center relative">
              <span className="material-symbols-outlined absolute left-3 text-outline" style={{ fontVariationSettings: "'FILL' 0" }}>search</span>
              <input
                className="bg-surface-container-low border border-transparent focus:border-primary focus:bg-surface focus:ring-0 rounded-full py-2 pl-10 pr-4 text-body-md font-body-md text-on-surface placeholder:text-outline w-64 transition-colors"
                placeholder="Search skills..."
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="text-on-surface-variant hover:text-primary transition-colors duration-200 p-1 block"
              >
                <span className="material-symbols-outlined block" style={{ fontVariationSettings: "'FILL' 0" }}>notifications</span>
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-12 w-80 bg-white dark:bg-on-surface rounded-xl border border-surface-container-high p-4 shadow-xl z-50">
                  <h4 className="font-label-md text-label-md font-bold mb-2">Notifications</h4>
                  <div className="flex flex-col gap-2">
                    <div className="p-2 hover:bg-surface-container rounded-lg text-xs">
                      <p className="font-semibold text-left">System Update</p>
                      <p className="text-on-surface-variant text-[10px] text-left">Welcome to SkillSwap Kinetic Exchange!</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/chat" className="text-on-surface-variant hover:text-primary transition-colors duration-200 p-1 block">
              <span className="material-symbols-outlined block" style={{ fontVariationSettings: "'FILL' 0" }}>chat_bubble</span>
            </Link>
            
            <Link href="/login" className="bg-primary text-on-primary font-label-md text-label-md rounded-xl px-6 py-3 shadow-[0_4px_14px_rgba(0,64,223,0.3)] hover:shadow-[0_6px_20px_rgba(0,64,223,0.4)] hover:-translate-y-0.5 transition-all duration-300 hidden sm:block">
              Start Swapping
            </Link>

            <Link href="/profile" className="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-variant cursor-pointer hover:border-primary transition-colors block">
              <img
                alt="User profile"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuQSv62R6bJiCemwf78oz-vyEd2X5VmmX0y4Z5XYXuqzrnPGkvvD3WL-PlEZioClKrCAOXrB3IJEY4hMplSJIcsCuLI1fMfIeC7p1QqA4_w9w-9kHapN59BIms2H-V6rj7jcKzeagn8hEC_wk23yeiLvuT7cZWF4PYqtEf-AxJwsTUbGTtVaH2xXEgSKzxSJaefP-HEIdiArMzMT0hvgZs50WB34nA7jbwI2EC5KpKUqWzykwDIqNR9DjswhyAaFYaffBFa0dPeAw"
              />
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-24 pb-32 lg:pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full relative">
        
        {/* Hero Section */}
        <section className="relative min-h-[700px] flex flex-col justify-center items-center text-center py-stack-lg hero-gradient rounded-3xl overflow-hidden mb-stack-lg border border-surface-container-high shadow-[0_20px_60px_rgba(107,56,212,0.05)]">
          {/* Decorative Background Glows */}
          <div className="absolute top-10 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 max-w-3xl px-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary-fixed/50 text-on-secondary-fixed-variant font-label-md text-label-md mb-8 border border-secondary/20">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              Over 5,000 successful swaps this semester
            </div>
            
            <h1 className="font-display-lg text-display-lg md:text-headline-lg-mobile md:font-headline-lg-mobile text-on-surface mb-stack-md leading-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary pb-1">
              Learn. Teach.<br/>Grow Together.
            </h1>
            
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
              The peer-to-peer skill exchange platform built specifically for college students. Trade your coding knowledge for Spanish tutoring, seamlessly and for free.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-stack-sm justify-center items-center w-full">
              <Link href="/login" className="w-full sm:w-auto bg-primary text-on-primary font-label-md text-label-md rounded-xl px-8 py-4 shadow-[0_10px_30px_rgba(0,64,223,0.3)] hover:shadow-[0_15px_40px_rgba(0,64,223,0.4)] hover:-translate-y-1 transition-all duration-300 text-center">
                Get Started
              </Link>
              <Link href="/skills" className="w-full sm:w-auto bg-transparent text-primary font-label-md text-label-md rounded-xl px-8 py-4 border-2 border-primary/20 hover:border-primary hover:bg-primary/5 transition-all duration-300 text-center">
                Explore Skills
              </Link>
            </div>
          </div>
          
          {/* Floating Skill Pills (Decorative) */}
          <div className="absolute top-1/4 left-[10%] hidden lg:flex items-center gap-2 bg-surface p-3 rounded-full shadow-lg border border-surface-container-high animate-[bounce_3s_infinite_ease-in-out]">
            <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-sm">code</span>
            </div>
            <span className="font-label-md text-label-md text-on-surface pr-2">Python 101</span>
          </div>
          
          <div className="absolute bottom-1/3 right-[10%] hidden lg:flex items-center gap-2 bg-surface p-3 rounded-full shadow-lg border border-surface-container-high animate-[bounce_4s_infinite_ease-in-out_reverse]">
            <div className="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-sm">translate</span>
            </div>
            <span className="font-label-md text-label-md text-on-surface pr-2">Conversational Spanish</span>
          </div>
        </section>

        {/* Features Bento Grid */}
        <section className="py-stack-lg mb-stack-lg">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">Why SkillSwap?</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto">A smarter way to learn. We've designed a system that rewards collaboration and makes finding the right study partner effortless.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            
            {/* Feature 1: Credit System */}
            <div className="glass-panel p-stack-lg rounded-3xl md:col-span-2 shadow-[0_10px_30px_rgba(45,91,255,0.05)] hover:shadow-[0_15px_40px_rgba(45,91,255,0.1)] transition-all duration-300 group">
              <div className="w-14 h-14 rounded-2xl bg-secondary-fixed flex items-center justify-center text-secondary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Credit Barter System</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Don't have a direct swap match? Earn 'Knowledge Credits' by teaching what you know, and spend them later to learn something new from anyone in the network. It's a completely cashless economy.</p>
            </div>
            
            {/* Feature 2: AI Matching */}
            <div className="glass-panel p-stack-lg rounded-3xl shadow-[0_10px_30px_rgba(45,91,255,0.05)] hover:shadow-[0_15px_40px_rgba(45,91,255,0.1)] transition-all duration-300 group bg-surface-container-low">
              <div className="w-14 h-14 rounded-2xl bg-primary-fixed flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-on-surface mb-3">AI Matching</h3>
              <p className="font-body-md text-body-md text-on-surface-variant">Our smart algorithm pairs you with peers based on skill level, availability, and complementary learning styles.</p>
            </div>
            
            {/* Feature 3: Gamified Learning */}
            <div className="glass-panel p-stack-lg rounded-3xl md:col-span-3 flex flex-col md:flex-row items-center gap-gutter shadow-[0_10px_30px_rgba(45,91,255,0.05)] hover:shadow-[0_15px_40px_rgba(45,91,255,0.1)] transition-all duration-300">
              <div className="flex-1 text-left">
                <div className="w-14 h-14 rounded-2xl bg-surface-variant flex items-center justify-center text-on-surface-variant mb-6">
                  <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>leaderboard</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-on-surface mb-3">Gamified Progression</h3>
                <p className="font-body-md text-body-md text-on-surface-variant mb-6">Level up your profile, earn verified endorsements, and climb the campus leaderboard. Turn your study sessions into achievements you can showcase.</p>
                <Link href="/leaderboard" className="text-primary font-label-md text-label-md flex items-center gap-1 hover:gap-2 transition-all">
                  View Leaderboard <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
              <div className="w-full md:w-1/2 h-48 bg-gradient-to-br from-primary-container to-secondary-container rounded-2xl relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "20px 20px" }}></div>
                <div className="flex items-end gap-2 z-10">
                  <div className="w-8 h-16 bg-white/30 rounded-t-lg backdrop-blur-sm animate-[pulse_2s_infinite]"></div>
                  <div className="w-8 h-24 bg-white/50 rounded-t-lg backdrop-blur-sm animate-[pulse_2.5s_infinite]"></div>
                  <div className="w-8 h-32 bg-white rounded-t-lg shadow-lg relative flex justify-center">
                    <span className="material-symbols-outlined absolute -top-8 text-white animate-bounce">star</span>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </section>

        {/* How it Works */}
        <section className="py-stack-lg mb-stack-lg bg-surface-container-lowest rounded-3xl p-margin-desktop shadow-sm border border-surface-container-low">
          <div className="text-center mb-16">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">How it Works</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">Start exchanging skills in three simple steps.</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-gutter relative">
            {/* Connecting Line */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-outline-variant/30 z-0"></div>
            
            {/* Step 1 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-24 h-24 mx-auto bg-surface border-4 border-surface-container-highest rounded-full flex items-center justify-center mb-6 shadow-md shadow-primary/5">
                <span className="font-headline-lg text-headline-lg text-primary">1</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Create Profile</h4>
              <p className="font-body-md text-body-md text-on-surface-variant">List what you want to learn and what you're willing to teach.</p>
            </div>
            
            {/* Step 2 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-24 h-24 mx-auto bg-surface border-4 border-surface-container-highest rounded-full flex items-center justify-center mb-6 shadow-md shadow-secondary/5">
                <span className="font-headline-lg text-headline-lg text-secondary">2</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Find a Match</h4>
              <p className="font-body-md text-body-md text-on-surface-variant">Browse requests or let our AI suggest the perfect study partner.</p>
            </div>
            
            {/* Step 3 */}
            <div className="flex-1 text-center relative z-10">
              <div className="w-24 h-24 mx-auto bg-surface border-4 border-surface-container-highest rounded-full flex items-center justify-center mb-6 shadow-md shadow-primary/5">
                <span className="font-headline-lg text-headline-lg text-on-surface">3</span>
              </div>
              <h4 className="font-headline-md text-headline-md text-on-surface mb-2">Swap &amp; Learn</h4>
              <p className="font-body-md text-body-md text-on-surface-variant">Meet up on campus or online. Confirm the session to transfer credits.</p>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-stack-lg">
          <div className="text-center mb-12">
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4">Student Stories</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter text-left">
            {/* Testimonial 1 */}
            <div className="bg-surface p-stack-md rounded-2xl shadow-[0_4px_20px_rgba(45,91,255,0.06)] border border-surface-container-high relative">
              <span className="material-symbols-outlined text-4xl text-primary/20 absolute top-4 right-4">format_quote</span>
              <p className="font-body-lg text-body-lg text-on-surface italic mb-6">"I needed help with Data Structures, but couldn't afford a tutor. I swapped my Graphic Design skills for CS tutoring and passed my midterms. The platform is incredibly intuitive."</p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high">
                  <img
                    alt="Student"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnIEvxZe2BZ8w8LSBVvnv2VS1ixt8PQZuDRXrBaDNgdH6G-0cL0MaCTxIfv22nsdAUBDsLrCOJs2tJc2hJpNSy8N1bpFSPfmJa9DRE3h3PbCxRUQ0vDYdQ0YcRMxFEJNb6q1kaay9feo1DtM3GhLW8onIv5x4xBCK0zv5WNa7Kii0VbWrAm0gZoCd5T13PMT8lb-eqZLREB9sWz8LplwzxvcLL6evXBNTSjORVB_umHoHU7JDhA8HNr85Z6FK4aK9vEZXxHDMVYDY"
                  />
                </div>
                <div>
                  <h5 className="font-label-md text-label-md text-on-surface">Sarah J.</h5>
                  <p className="font-caption text-caption text-on-surface-variant">Computer Science / Design Major</p>
                </div>
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-surface p-stack-md rounded-2xl shadow-[0_4px_20px_rgba(45,91,255,0.06)] border border-surface-container-high relative">
              <span className="material-symbols-outlined text-4xl text-secondary/20 absolute top-4 right-4">format_quote</span>
              <p className="font-body-lg text-body-lg text-on-surface italic mb-6">"The credit system is genius. I tutored a freshman in Calculus, earned 3 credits, and used them to get help with my French final from a senior. It feels like a real community."</p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-surface-container-high">
                  <img
                    alt="Student"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrv3EopNb-cMuAB_UWnlvj_DnI1JtIN-wGN6GHL3KfDNNN4-x_UqYBS1T92U3P8xAuYMsf5ScIMZpJpQyXO0wNLxY9j4oFs-QV05ST8Ev2owR17En-XnA0ccl-KHZR4yadoKthPL3SZL4cC9AcOftnHzy46TAlDLpdihTehTJCbr9tnoo6Zrs_HRw7LXo3PGFnGxGBSraq21p_4G8jfmKV5V-8GyJzM8jFW-HwNQtQ5aMwAixumVCupMRtJ9RXwiHnEAFEiHIl9Sw"
                  />
                </div>
                <div>
                  <h5 className="font-label-md text-label-md text-on-surface">Marcus T.</h5>
                  <p className="font-caption text-caption text-on-surface-variant">Applied Mathematics</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full py-stack-lg bg-surface-container-lowest dark:bg-on-surface flex flex-col md:flex-row justify-between items-center px-margin-desktop max-w-container-max mx-auto border-t-0 shadow-none pb-24 lg:pb-stack-lg text-center md:text-left">
        <div className="mb-4 md:mb-0">
          <span className="font-headline-md text-headline-md font-bold text-primary block mb-2">SkillSwap</span>
          <span className="font-caption text-caption text-on-surface dark:text-surface">© 2024 SkillSwap University. All rights reserved.</span>
        </div>
        
        <div className="flex gap-gutter items-center mb-4 md:mb-0 justify-center">
          <a className="font-caption text-caption text-on-surface-variant hover:text-primary hover:underline transition-all cursor-pointer" href="#">Privacy</a>
          <a className="font-caption text-caption text-on-surface-variant hover:text-primary hover:underline transition-all cursor-pointer" href="#">Terms</a>
          <a className="font-caption text-caption text-on-surface-variant hover:text-primary hover:underline transition-all cursor-pointer" href="#">Safety</a>
          <a className="font-caption text-caption text-on-surface-variant hover:text-primary hover:underline transition-all cursor-pointer" href="#">Support</a>
        </div>
        
        <div className="flex gap-4 justify-center">
          <a className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">share</span>
          </a>
          <a className="w-8 h-8 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-primary-container/20 transition-colors" href="#">
            <span className="material-symbols-outlined text-sm">mail</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
