"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useUser } from "@/components/user-context";

export default function LoginPage() {
  const router = useRouter();
  const { user, login, signup } = useUser();
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (user.loggedIn) {
      router.push("/dashboard");
    }
  }, [user.loggedIn, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    try {
      if (activeTab === "login") {
        await login(email, password);
      } else {
        await signup(fullName, email, password);
      }
    } catch (err: any) {
      setErrorMsg(err.message || "An authentication error occurred.");
    }
  };

  return (
    <div className="bg-background text-on-background font-body-md antialiased min-h-screen flex items-center justify-center relative py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Dynamic Animated Radial Background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#e9ddff_0%,#faf8ff_50%,#f2f3ff_100%)] z-0"></div>
      <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle,rgba(132,85,239,0.1)_0%,transparent_60%),radial-gradient(circle_at_100%_100%,rgba(0,64,223,0.08)_0%,transparent_50%)] animate-[spin_40s_linear_infinite] z-0"></div>

      <div className="w-full max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-gutter z-10 relative items-center">
        
        {/* Left Side: Branding & Value Prop */}
        <div className="hidden lg:flex flex-col justify-center px-margin-desktop space-y-stack-lg text-left">
          <div>
            <Link href="/" className="font-display-lg text-display-lg font-extrabold text-primary mb-stack-sm block hover:opacity-90 transition-opacity">
              SkillSwap
            </Link>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
              Join the university's premier skill-sharing network. Swap your expertise, collaborate with peers, and level up your college experience.
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-stack-md">
            <div className="glass-panel p-stack-md rounded-xl">
              <div className="bg-secondary-fixed/50 w-12 h-12 rounded-full flex items-center justify-center mb-stack-sm text-secondary">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
              </div>
              <h3 className="font-label-md text-label-md mb-1 text-on-surface">Learn Anything</h3>
              <p className="font-caption text-caption text-on-surface-variant">From coding to calculus, find a peer to guide you.</p>
            </div>
            
            <div className="glass-panel p-stack-md rounded-xl">
              <div className="bg-primary-fixed/50 w-12 h-12 rounded-full flex items-center justify-center mb-stack-sm text-primary">
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>handshake</span>
              </div>
              <h3 className="font-label-md text-label-md mb-1 text-on-surface">Share Expertise</h3>
              <p className="font-caption text-caption text-on-surface-variant">Teach what you know and earn swap credits.</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="w-full max-w-md mx-auto lg:ml-auto glass-panel p-stack-lg rounded-2xl bg-white/70 backdrop-blur-2xl">
          {/* Mobile Brand Header */}
          <div className="lg:hidden text-center mb-stack-lg">
            <h1 className="font-headline-lg-mobile text-headline-lg-mobile text-primary font-extrabold">SkillSwap</h1>
            <p className="font-caption text-caption text-on-surface-variant mt-2">University skill-sharing network</p>
          </div>

          {/* Tab Toggles */}
          <div className="flex p-1 bg-surface-container-low rounded-xl mb-stack-lg relative z-0">
            <button
              onClick={() => setActiveTab("login")}
              className={`flex-1 py-2 text-center rounded-lg font-label-md text-label-md transition-all duration-300 z-10 ${
                activeTab === "login"
                  ? "bg-white shadow-sm text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("signup")}
              className={`flex-1 py-2 text-center rounded-lg font-label-md text-label-md transition-all duration-300 z-10 ${
                activeTab === "signup"
                  ? "bg-white shadow-sm text-primary"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              Sign Up
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 text-red-600 rounded-xl text-xs font-semibold border border-red-200 mb-4 text-center animate-[fadeIn_0.3s]">
              {errorMsg}
            </div>
          )}

          {/* Form */}
          <form className="space-y-stack-md text-left" onSubmit={handleSubmit}>
            {activeTab === "signup" && (
              <div className="space-y-2">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="name">Full Name</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">person</span>
                  <input
                    className="w-full pl-10 pr-4 py-3 rounded-xl input-glass bg-slate-100/80 border border-transparent focus:border-primary focus:bg-white focus:ring-0 font-body-md text-body-md text-on-surface focus:outline-none transition-all focus:shadow-[0_0_0_4px_rgba(0,64,223,0.1)]"
                    id="name"
                    placeholder="Jane Doe"
                    required
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="block font-label-md text-label-md text-on-surface" htmlFor="email">University Email</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">mail</span>
                <input
                  className="w-full pl-10 pr-4 py-3 rounded-xl input-glass bg-slate-100/80 border border-transparent focus:border-primary focus:bg-white focus:ring-0 font-body-md text-body-md text-on-surface focus:outline-none transition-all focus:shadow-[0_0_0_4px_rgba(0,64,223,0.1)]"
                  id="email"
                  placeholder="student@university.edu"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="block font-label-md text-label-md text-on-surface" htmlFor="password">Password</label>
                {activeTab === "login" && (
                  <a className="font-caption text-caption text-primary hover:underline" href="#">Forgot password?</a>
                )}
              </div>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">lock</span>
                <input
                  className="w-full pl-10 pr-10 py-3 rounded-xl input-glass bg-slate-100/80 border border-transparent focus:border-primary focus:bg-white focus:ring-0 font-body-md text-body-md text-on-surface focus:outline-none transition-all focus:shadow-[0_0_0_4px_rgba(0,64,223,0.1)]"
                  id="password"
                  placeholder="••••••••"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-primary transition-colors p-1"
                  type="button"
                >
                  <span className="material-symbols-outlined block">{showPassword ? "visibility_off" : "visibility"}</span>
                </button>
              </div>
            </div>

            <button className="w-full bg-primary text-on-primary font-label-md text-label-md py-3 rounded-xl hover:opacity-90 active:scale-95 transition-all duration-200 shadow-md cursor-pointer" type="submit">
              {activeTab === "login" ? "Sign In" : "Create Account"}
            </button>

            <div className="relative py-4 flex items-center justify-center">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant/50"></div>
              </div>
              <div className="relative bg-white/90 px-4 font-caption text-caption text-outline">Or continue with</div>
            </div>

            <div className="grid grid-cols-2 gap-stack-sm">
              <button
                onClick={() => login("google.student@university.edu", "Google Student")}
                className="flex items-center justify-center gap-2 py-2.5 border border-outline-variant rounded-xl hover:bg-surface-container-low transition-colors font-label-md text-label-md text-on-surface cursor-pointer bg-white"
                type="button"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                </svg>
                Google
              </button>
              
              <button
                onClick={() => login("campus.id@university.edu", "Campus Student")}
                className="flex items-center justify-center gap-2 py-2.5 border border-outline-variant rounded-xl hover:bg-surface-container-low transition-colors font-label-md text-label-md text-on-surface cursor-pointer bg-white"
                type="button"
              >
                <svg className="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.99 13.9v-3.72h9.36c.14.73.22 1.5.22 2.33 0 6.6-4.49 11.29-11.46 11.29-6.47 0-11.72-5.25-11.72-11.72S3.63.36 10.1.36c3.15 0 5.9 1.15 8.01 3.12l-2.67 2.67c-1.1-1.03-2.73-1.85-5.34-1.85-4.43 0-8.07 3.65-8.07 8.08s3.64 8.08 8.07 8.08c5.03 0 7.02-3.41 7.42-5.46h-5.53z"></path>
                </svg>
                Campus ID
              </button>
            </div>
          </form>

          <p className="font-caption text-caption text-on-surface-variant text-center mt-stack-md">
            By continuing, you agree to SkillSwap's <a className="text-primary hover:underline cursor-pointer">Terms of Service</a> and <a className="text-primary hover:underline cursor-pointer">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
