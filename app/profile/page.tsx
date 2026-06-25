"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import DashboardLayout from "@/components/DashboardLayout";
import { useUser, UserProfile } from "@/components/user-context";

interface Review {
  id: string;
  name: string;
  avatar: string;
  swapType: string;
  rating: number;
  comment: string;
}

const predefinedAvatars = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDEroQYAzbhSs3yZFX-vSb9BEKwPKCiGNGhBnbHrtI6WyoCwZR3dFp8UO1hSUT4WxrEijMbU0PvIKJjcYPNp2WvPmpuU2TKKwT5MXR8a61E1pHkTG4yJNnT_byqy-p-gUPhorkkLlKOypBCfeEnR5LkzdlAHFdUx6qUAkMNCUJrmmM5tkfNIBWf3x_UlffKe1N4NAXfgA_xVZ-SZycglnprr_nMqfZdcj96RbPJd_wYZkMJ3CoJdcvQqpIXREtlO_MtbnY-QVBpZg8",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAvymy7JSkE3P2eHNm0CJAuprL2AW7CE5rjJqfsI5UGszcVKW9YS_fxY56IEyUYBcGovZrYeMvBcufSWKyONcBBM9by137nOH2lmWbO41Rer8bwznAf5x90WzncdGqhetj98dyOn7jotS9sKeW5kQ3VgSokBCEh5t-xrmppvp05WA_KzJ1VNt1puMksqvgTR5UK3xaZqWM9hykkRFHYis1KDdyd08amdc8JtAmiusYJFunH9_qmfr8nnj1OL78B_swRIywwaY6DzPA",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCGPMrifGIrlwk67YjlJk_ikYvACvria0h9DTlFLBeApaVhmOY_BPU47WvOTOJcUiJ0QwKiTeENABlAKcyayr8fGLDWYuruXwKlrQX-CcFUMRhsmHdZdtFkvCunDL2XvJTB8jK7tFt6RRLDSwY4qzhphJFyS2alJXFfBCt2aN2SDvHvce5H7vZ94C0P8wAuu1ikJ6F_RrpDJ7AJoNlG_kZ-I3arY7L21STOOlF7gCB_5R43SWDwK_E1JJvg7XFxRKqh3jGZuNdcihQ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDnTucLb8QskAyrGRr9oJEZAUUV1bh1wWuICevfO8A3ckZr91OgC5ctoBi5VZigtY01oC54UBCy4UBMuWqEDoACF-2LCxHRkfEgfHZ4zrGq5PxXSfX0VC0xNzIAQdFjrEyqbfLP1fY9_W0Ukkt-Ge7zrpSd0fZJebhx3sTS88GpT6oFibce_uJdyDaor2jSKlLu9c25YsUrJRlWhPOetBIHDxBvH9ChqgGBUXVB3HeXpQ9WrpblWC_F41ZLS8o"
];

const peersList = [
  {
    id: "1",
    name: "Sarah J.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc-9s646ABkJuxXtWaO1fsq66gTwRd1DsvS2lip1GfssJ0lv9hMoEesqlP7QxU7357sb6UKl99fHuFddjONlLJ_TLZFx_Nf5nwmW5RbcvKbpPK1sFNbK5XmW0MUnxNzWVTCdIHe574JT1L6gvi6EiN4pHA0HLUfCWvuqU6CUbHNC68oQKOPvLDnnLSEsT352mmOwhQp0YdIdGv6tMwpUDGSBn9Fl9kh0NP4m8afJOag6DXeKNR6995gNBIRO76m0m5DciJu8_Pj8o",
    major: "Computer Science",
    year: "3rd Year Student",
    bio: "Software engineering student focused on frontend technologies. I love building responsive web apps with React.",
    skillsTeach: ["React.js", "Python", "Data Structures"],
    skillsLearn: ["Spanish", "French", "German"],
    schedule: { Mon: "10am - 12pm", Tue: "2pm - 4pm", Wed: "10am - 1pm", Thu: "-", Fri: "-" },
    rating: 4.9,
    format: "Online",
    department: "Computer Science",
  },
  {
    id: "2",
    name: "David K.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCry45o6my2891yXda_4eEx5jjJKRSRCzST0VO2DxO4smWc-_ON7iS004C5uxFYscUY8jPcwU8P3yfR6pV0X9LkNEAbIEu37zqjG6sltG8RztwH_KtHjGdJJE4XGRmkbVcRwWjLk1CydtR8FOPqq1I90JIhhQPELToJ_gsg9BJhFbBZ7MptC0kyxu9mI3JVE7YQdcysRCNfoGmENHT1i8fZW6HEqPBk0PQuBjXWZptzNfUTYuWcVvy_adecVzveTHTcs3rg10QN8X8",
    major: "Fine Arts",
    year: "4th Year Student",
    bio: "UI/UX designer with a passion for clean typography and functional layouts. Looking to learn Python for automation.",
    skillsTeach: ["Figma", "UI/UX", "Photoshop"],
    skillsLearn: ["Python", "JavaScript"],
    schedule: { Mon: "-", Tue: "2pm - 4pm", Wed: "-", Thu: "3pm - 5pm", Fri: "-" },
    rating: 4.7,
    format: "In-Person",
    department: "Arts & Humanities",
  },
  {
    id: "3",
    name: "Elena R.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsSjv2nU7qX1k0OrgPRbdhzf9ukO4GsP233aW1XqYP4cp3-PeCLMtWc_jPub3vd5KezHl2iVdg71qdnopbv6fTIvxVeygdaAhOYb4fcktCyPtC3sxTBrDD_H_X59SLv_b5pLLiO1qFtNB1VKXhJEFegBh0GNP0xgYYoFzbDf1NicW75NgIB3N_S8sROoQgVajEUw6ql3Pk9-sIpRptg0jZFopCw519A62urpxGeJ6QLOfhYo_XBzM6iIulsBXLQNT_Th2cWfsIkBg",
    major: "Linguistics",
    year: "Graduate Student",
    bio: "Native Spanish speaker studying multilingual systems. Happy to exchange language conversation for coding help.",
    skillsTeach: ["Spanish", "French", "German"],
    skillsLearn: ["React.js", "HTML/CSS"],
    schedule: { Mon: "10am - 1pm", Tue: "-", Wed: "10am - 1pm", Thu: "-", Fri: "-" },
    rating: 5.0,
    format: "Online",
    department: "Arts & Humanities",
  },
  {
    id: "4",
    name: "Marcus T.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrv3EopNb-cMuAB_UWnlvj_DnI1JtIN-wGN6GHL3KfDNNN4-x_UqYBS1T92U3P8xAuYMsf5ScIMZpJpQyXO0wNLxY9j4oFs-QV05ST8Ev2owR17En-XnA0ccl-KHZR4yadoKthPL3SZL4cC9AcOftnHzy46TAlDLpdihTehTJCbr9tnoo6Zrs_HRw7LXo3PGFnGxGBSraq21p_4G8jfmKV5V-8GyJzM8jFW-HwNQtQ5aMwAixumVCupMRtJ9RXwiHnEAFEiHIl9Sw",
    major: "Applied Mathematics",
    year: "3rd Year Student",
    bio: "Math enthusiast. I can tutor in any level of Calculus or Statistics. I want to learn more about UI design.",
    skillsTeach: ["Calculus", "MATLAB", "Statistics"],
    skillsLearn: ["Figma", "UI/UX"],
    schedule: { Mon: "-", Tue: "-", Wed: "-", Thu: "3pm - 5pm", Fri: "11am - 2pm" },
    rating: 4.8,
    format: "In-Person",
    department: "Computer Science",
  },
  {
    id: "5",
    name: "Chloe W.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuArAU56RJU4YYL0DdPEskGWSfpcxK1Z-C0f1s6yv2dzChdaKaZ_9Ayv0v-YmBX9N3NqtBhk5SaJ9CGVvLplb8LREwSVd4i9HWNxRQ8jOUPBuDpXY45V56P3JyWxKtNlOXY2lYjqRy8h5CfA_7PZVas3tE7X0TDDPn5M2F2vah61WyeSbXNFog_CBgrkVQ3unj4jAJzXhuYcQCrSyLfaKMdCWudLdFCFdtfN4x9uDjadMjIaS6w29fmqVDrHOuK60YHhyu2jN9spm_I",
    major: "Musicology",
    year: "4th Year Student",
    bio: "Violinist and pianist. I can teach music theory or basic instruments. Looking for help in CS101.",
    skillsTeach: ["Piano Basics", "Music Theory", "Violin"],
    skillsLearn: ["Python", "Calculus"],
    schedule: { Mon: "11am - 2pm", Tue: "-", Wed: "-", Thu: "-", Fri: "11am - 2pm" },
    rating: 4.9,
    format: "In-Person",
    department: "Arts & Humanities",
  }
];

const getPeerReviews = (peerName: string): Review[] => [
  {
    id: "pr1",
    name: "Jordan M.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwIytQ60BDQzgoPhPEhm8trqKdtysiCTRZ7wTRChdavB5cM-F4Cm8eA6PMCqkWANhvpvDYSocqn9b9AwFg4megAtAwy9P8Regqnf_4gVCM5m_bV6Y_pFd222tMO1L7i5IsvDMjEapAUYqvSPUeViTkVIxcRXYC-9obzeT_bcf_LZbs02VwAHOSBlpIPic9Gv7b21GjP5wGn5a0azTHI_p0rYiKGlSBiVPgU9SCAd2_pP9MOvRLHW_XGyaiQ4JD55IPmtAIB8JPtBE",
    swapType: `Swapped skills with ${peerName}`,
    rating: 5,
    comment: `${peerName} was incredibly patient and explained all concepts clearly. The lesson was productive and fun!`,
  },
  {
    id: "pr2",
    name: "Sam T.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbjPvlHTW12bNvhft9OgWRqYLBuN4I5-uQe0dVT6Hl4rABmNRqeEvXLSYI2G9BZWWlpxlB4jS6mXumXrIkn5b9ANmOgDkt5t9LBQVcDaS5D_wjPdNj8KQQ6-9guIYuahJBUh6Aqj7IiHVu86D14NuadG763OzbPXQweuGpIKX9Jy8vOXREFVgUHPw78W20OciJngf8HPu-_Q1qyYof8Dco5sQBnczcW1Guc2TbmTXaP8apPSYuGPMKb5otb7bXylWLUduvUJED5mU",
    swapType: `Learned from ${peerName}`,
    rating: 4,
    comment: `Clear explanations, punctual, and very knowledgeable. High recommendation for study swaps.`,
  }
];

export default function ProfilePage() {
  const { user, updateProfile, transactions, addCredits } = useUser();
  const searchParams = useSearchParams();
  const router = useRouter();

  // Peer configuration
  const peerId = searchParams.get("id");
  const isPeerProfile = !!peerId;
  const peerData = isPeerProfile ? peersList.find((p) => p.id === peerId) : null;

  // Tab state linked to URL params (Force "info" if viewing peer)
  const activeTab = isPeerProfile ? "info" : (searchParams.get("tab") || "info");

  // Editing profile details state
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingSchedule, setIsEditingSchedule] = useState(false);
  const [bio, setBio] = useState(user.bio);
  const [major, setMajor] = useState(user.major);
  const [year, setYear] = useState(user.year);
  const [name, setName] = useState(user.name);
  const [selectedAvatar, setSelectedAvatar] = useState(user.avatar);
  const [showAvatarPicker, setShowAvatarPicker] = useState(false);

  // Availability Schedule State
  const defaultSchedule = {
    Mon: "10am - 12pm",
    Tue: "2pm - 4pm",
    Wed: "10am - 1pm",
    Thu: "3pm - 5pm",
    Fri: "11am - 2pm",
  };
  const [localSchedule, setLocalSchedule] = useState(defaultSchedule);

  // Skills
  const [skillsCanTeach, setSkillsCanTeach] = useState(["React.js", "Python", "Data Structures", "UI Design"]);
  const [newTeachSkill, setNewTeachSkill] = useState("");
  const [skillsWantLearn, setSkillsWantLearn] = useState(["Conversational Spanish", "Calculus II", "Creative Writing"]);
  const [newLearnSkill, setNewLearnSkill] = useState("");

  // Settings tab states
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [publicProfile, setPublicProfile] = useState(true);
  const [password, setPassword] = useState("");
  const [showPasswordSuccess, setShowPasswordSuccess] = useState(false);

  // Sync edits if base user changes
  useEffect(() => {
    setBio(user.bio);
    setMajor(user.major);
    setYear(user.year);
    setName(user.name);
    setSelectedAvatar(user.avatar);
  }, [user]);

  // Load local schedule from LocalStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("ss_availability");
      if (stored) {
        try {
          setLocalSchedule(JSON.parse(stored));
        } catch (e) {
          console.error(e);
        }
      }
    }
  }, []);

  const reviews: Review[] = isPeerProfile && peerData
    ? getPeerReviews(peerData.name)
    : [
        {
          id: "r1",
          name: "Jordan M.",
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwIytQ60BDQzgoPhPEhm8trqKdtysiCTRZ7wTRChdavB5cM-F4Cm8eA6PMCqkWANhvpvDYSocqn9b9AwFg4megAtAwy9P8Regqnf_4gVCM5m_bV6Y_pFd222tMO1L7i5IsvDMjEapAUYqvSPUeViTkVIxcRXYC-9obzeT_bcf_LZbs02VwAHOSBlpIPic9Gv7b21GjP5wGn5a0azTHI_p0rYiKGlSBiVPgU9SCAd2_pP9MOvRLHW_XGyaiQ4JD55IPmtAIB8JPtBE",
          swapType: "Swapped React for Spanish",
          rating: 5,
          comment: "Alex was super patient while explaining React hooks to me. Her Spanish is coming along great too! Highly recommend.",
        },
        {
          id: "r2",
          name: "Sam T.",
          avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbjPvlHTW12bNvhft9OgWRqYLBuN4I5-uQe0dVT6Hl4rABmNRqeEvXLSYI2G9BZWWlpxlB4jS6mXumXrIkn5b9ANmOgDkt5t9LBQVcDaS5D_wjPdNj8KQQ6-9guIYuahJBUh6Aqj7IiHVu86D14NuadG763OzbPXQweuGpIKX9Jy8vOXREFVgUHPw78W20OciJngf8HPu-_Q1qyYof8Dco5sQBnczcW1Guc2TbmTXaP8apPSYuGPMKb5otb7bXylWLUduvUJED5mU",
          swapType: "Swapped Python for Calculus",
          rating: 4,
          comment: "Great Python tutor, very clear explanations. Punctual for all our swap sessions.",
        },
      ];

  const handleAddTeachSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTeachSkill.trim() && !skillsCanTeach.includes(newTeachSkill.trim())) {
      setSkillsCanTeach([...skillsCanTeach, newTeachSkill.trim()]);
      setNewTeachSkill("");
    }
  };

  const handleAddLearnSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newLearnSkill.trim() && !skillsWantLearn.includes(newLearnSkill.trim())) {
      setSkillsWantLearn([...skillsWantLearn, newLearnSkill.trim()]);
      setNewLearnSkill("");
    }
  };

  const handleDeleteTeachSkill = (skill: string) => {
    setSkillsCanTeach(skillsCanTeach.filter((s) => s !== skill));
  };

  const handleDeleteLearnSkill = (skill: string) => {
    setSkillsWantLearn(skillsWantLearn.filter((s) => s !== skill));
  };

  const handleSaveProfile = () => {
    updateProfile({
      name,
      bio,
      major,
      year,
      avatar: selectedAvatar,
    });
    if (typeof window !== "undefined") {
      localStorage.setItem("ss_availability", JSON.stringify(localSchedule));
    }
    setIsEditing(false);
  };

  const handleClaimCredits = () => {
    addCredits(15, "Daily Login Reward Claimed");
  };

  const handleBuyCredits = (amount: number, price: string) => {
    addCredits(amount, `Purchased Credits Package (${amount} Credits)`);
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim().length >= 6) {
      setShowPasswordSuccess(true);
      setPassword("");
      setTimeout(() => setShowPasswordSuccess(false), 3000);
    }
  };

  const changeTab = (tabName: string) => {
    router.push(`/profile?tab=${tabName}`);
  };

  const activeName = isPeerProfile && peerData ? peerData.name : user.name;
  const activeMajor = isPeerProfile && peerData ? peerData.major : user.major;
  const activeYear = isPeerProfile && peerData ? peerData.year : user.year;
  const activeBio = isPeerProfile && peerData ? peerData.bio : user.bio;
  const activeAvatar = isPeerProfile && peerData ? peerData.avatar : selectedAvatar;
  
  const activeSkillsTeach = isPeerProfile && peerData ? peerData.skillsTeach : skillsCanTeach;
  const activeSkillsLearn = isPeerProfile && peerData ? peerData.skillsLearn : skillsWantLearn;
  const activeSchedule = isPeerProfile && peerData ? peerData.schedule : localSchedule;

  return (
    <DashboardLayout>
      <div className="flex-grow pt-4 pb-24 max-w-container-max mx-auto w-full flex flex-col lg:flex-row gap-gutter overflow-y-auto pr-1">
        
        {/* Left Profile Sidebar / Header card */}
        <aside className="w-full lg:w-1/3 flex flex-col gap-stack-lg text-left shrink-0">
          <div className="glass-panel rounded-xl p-stack-lg flex flex-col items-center text-center bg-white shadow-sm relative">
            
            {/* Avatar block */}
            <div className="relative mb-stack-md">
              <img
                alt="Profile photo"
                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg cursor-pointer hover:opacity-80 transition-opacity"
                src={activeAvatar}
                onClick={() => !isPeerProfile && isEditing && setShowAvatarPicker(!showAvatarPicker)}
              />
              {!isPeerProfile && isEditing && (
                <button
                  onClick={() => setShowAvatarPicker(!showAvatarPicker)}
                  className="absolute bottom-1 right-1 bg-primary text-on-primary p-2 rounded-full shadow-md hover:opacity-90 active:scale-95 transition-all text-xs flex items-center justify-center cursor-pointer border border-white"
                  title="Change avatar"
                >
                  <span className="material-symbols-outlined text-[16px]">photo_camera</span>
                </button>
              )}
              <span className="absolute bottom-2 right-2 w-4 h-4 bg-[#10b981] rounded-full border-2 border-white shadow-sm" title="Online"></span>
            </div>

            {/* Avatar Selector Dropdown */}
            {!isPeerProfile && isEditing && showAvatarPicker && (
              <div className="absolute top-44 bg-white border border-slate-200 shadow-xl rounded-xl p-3 z-50 w-64 text-left">
                <p className="text-xs font-bold text-on-surface-variant mb-2">Select Student Avatar:</p>
                <div className="grid grid-cols-4 gap-2">
                  {predefinedAvatars.map((url, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setSelectedAvatar(url);
                        setShowAvatarPicker(false);
                      }}
                      className={`w-12 h-12 rounded-full overflow-hidden border-2 cursor-pointer transition-all hover:scale-105 ${
                        selectedAvatar === url ? "border-primary" : "border-transparent"
                      }`}
                    >
                      <img src={url} alt={`Avatar option ${i}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!isPeerProfile && isEditing ? (
              <div className="w-full space-y-3 text-left">
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Display Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Major</label>
                  <input
                    type="text"
                    value={major}
                    onChange={(e) => setMajor(e.target.value)}
                    className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Academic Year</label>
                  <input
                    type="text"
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-on-surface-variant mb-1">Biography</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm text-left resize-none outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setSelectedAvatar(user.avatar);
                    }}
                    className="flex-1 bg-slate-100 text-on-surface py-2.5 rounded-xl font-label-md text-label-md hover:bg-slate-200 active:scale-95 transition-all shadow-sm cursor-pointer text-center"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSaveProfile}
                    className="flex-1 bg-primary text-on-primary py-2.5 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">save</span>
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h1 className="font-headline-lg text-headline-lg text-on-surface mb-1 font-bold">{activeName}</h1>
                <p className="font-body-lg text-body-lg text-primary font-medium mb-2">{activeMajor}</p>
                <div className="flex items-center gap-2 font-caption text-caption text-on-surface-variant bg-surface-container py-1 px-3 rounded-full mb-stack-md">
                  <span className="material-symbols-outlined text-sm">school</span>
                  {activeYear}
                </div>
                {isPeerProfile && peerData && (
                  <div className="flex items-center gap-1.5 font-label-md text-label-md bg-amber-50 text-amber-700 border border-amber-200 py-1 px-3.5 rounded-full mb-stack-md">
                    <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    {peerData.rating} Rating • {peerData.format}
                  </div>
                )}
                <p className="font-body-md text-body-md text-on-surface-variant mb-stack-lg">
                  {activeBio}
                </p>
                
                {isPeerProfile ? (
                  <div className="w-full space-y-2">
                    <Link
                      href={`/chat?id=${peerId}`}
                      className="w-full bg-primary text-on-primary py-3 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">chat</span>
                      Send Message
                    </Link>
                    <Link
                      href="/skills"
                      className="w-full bg-slate-100 text-on-surface py-3 rounded-xl font-label-md text-label-md hover:bg-slate-200 active:scale-95 transition-all shadow-sm text-center block cursor-pointer"
                    >
                      Back to Browse
                    </Link>
                  </div>
                ) : (
                  activeTab === "info" && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="w-full bg-primary text-on-primary py-3 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                      Edit Profile
                    </button>
                  )
                )}
              </>
            )}
          </div>

          {/* Verification Box */}
          <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
            <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-2 font-bold">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              Verification Status
            </h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-center gap-3 text-on-surface font-body-md text-body-md">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-sm font-bold">check</span>
                </div>
                University Email Verified
              </li>
              <li className="flex items-center gap-3 text-on-surface font-body-md text-body-md">
                <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-sm font-bold">check</span>
                </div>
                Student ID Confirmed
              </li>
            </ul>
          </div>
        </aside>

        {/* Right Content Area: Profile Tabs */}
        <div className="w-full lg:w-2/3 flex flex-col gap-stack-lg text-left">
          
          {/* Tab Navigation header (Hidden if viewing peer profile) */}
          {!isPeerProfile && (
            <div className="glass-panel rounded-xl p-1 bg-surface-container-low flex border border-slate-200">
              <button
                onClick={() => changeTab("info")}
                className={`flex-1 py-3 text-center rounded-lg font-label-md text-label-md transition-all duration-300 cursor-pointer ${
                  activeTab === "info"
                    ? "bg-primary text-on-primary font-bold shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Profile Info
              </button>
              <button
                onClick={() => changeTab("credits")}
                className={`flex-1 py-3 text-center rounded-lg font-label-md text-label-md transition-all duration-300 cursor-pointer ${
                  activeTab === "credits"
                    ? "bg-primary text-on-primary font-bold shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Credits &amp; Wallet
              </button>
              <button
                onClick={() => changeTab("settings")}
                className={`flex-1 py-3 text-center rounded-lg font-label-md text-label-md transition-all duration-300 cursor-pointer ${
                  activeTab === "settings"
                    ? "bg-primary text-on-primary font-bold shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Account Settings
              </button>
            </div>
          )}

          {/* TAB CONTENT: PROFILE INFO */}
          {activeTab === "info" && (
            <>
              {/* Skills Bento */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
                {/* Can Teach */}
                <div className="glass-panel rounded-xl p-stack-lg border-t-4 border-t-primary bg-white shadow-sm">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-2 font-bold">
                    <span className="material-symbols-outlined text-primary">local_library</span>
                    Skills I Can Teach
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {activeSkillsTeach.map((skill) => (
                      <span
                        key={skill}
                        className="bg-surface-container text-on-surface font-label-md text-[13px] px-3 py-1.5 rounded-full border border-slate-200 flex items-center gap-1 group animate-[fadeIn_0.5s]"
                      >
                        {skill}
                        {!isPeerProfile && isEditing && (
                          <button
                            onClick={() => handleDeleteTeachSkill(skill)}
                            className="text-error hover:scale-110 text-xs shrink-0 cursor-pointer block ml-1"
                            type="button"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  {!isPeerProfile && isEditing && (
                    <form onSubmit={handleAddTeachSkill} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add skill..."
                        value={newTeachSkill}
                        onChange={(e) => setNewTeachSkill(e.target.value)}
                        className="flex-grow p-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs"
                      />
                      <button type="submit" className="bg-primary text-on-primary px-3 rounded-lg text-xs font-bold cursor-pointer">
                        +
                      </button>
                    </form>
                  )}
                </div>

                {/* Want to Learn */}
                <div className="glass-panel rounded-xl p-stack-lg border-t-4 border-t-secondary-container bg-white shadow-sm">
                  <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-2 font-bold">
                    <span className="material-symbols-outlined text-secondary-container">psychology</span>
                    Skills I Want to Learn
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {activeSkillsLearn.map((skill) => (
                      <span
                        key={skill}
                        className="bg-secondary-fixed/30 text-on-surface font-label-md text-[13px] px-3 py-1.5 rounded-full border border-secondary-fixed/50 flex items-center gap-1 group animate-[fadeIn_0.5s]"
                      >
                        {skill}
                        {!isPeerProfile && isEditing && (
                          <button
                            onClick={() => handleDeleteLearnSkill(skill)}
                            className="text-error hover:scale-110 text-xs shrink-0 cursor-pointer block ml-1"
                            type="button"
                          >
                            ×
                          </button>
                        )}
                      </span>
                    ))}
                  </div>

                  {!isPeerProfile && isEditing && (
                    <form onSubmit={handleAddLearnSkill} className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add skill..."
                        value={newLearnSkill}
                        onChange={(e) => setNewLearnSkill(e.target.value)}
                        className="flex-grow p-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs"
                      />
                      <button type="submit" className="bg-primary text-on-primary px-3 rounded-lg text-xs font-bold cursor-pointer">
                        +
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Availability Schedule */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <div className="flex justify-between items-center mb-stack-md">
                  <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-2 font-bold">
                    <span className="material-symbols-outlined text-primary">calendar_month</span>
                    Availability Schedule
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="font-caption text-caption text-on-surface-variant bg-slate-100 px-2 py-1 rounded">EST Timezone</span>
                    {!isPeerProfile && (
                      isEditingSchedule ? (
                        <div className="flex gap-1.5 items-center">
                          <button
                            type="button"
                            onClick={() => setIsEditingSchedule(false)}
                            className="p-1 hover:bg-slate-100 text-error rounded-full cursor-pointer flex items-center justify-center transition-colors"
                            title="Cancel schedule edits"
                          >
                            <span className="material-symbols-outlined text-sm font-bold">close</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (typeof window !== "undefined") {
                                localStorage.setItem("ss_availability", JSON.stringify(localSchedule));
                              }
                              setIsEditingSchedule(false);
                            }}
                            className="p-1 hover:bg-slate-100 text-green-600 rounded-full cursor-pointer flex items-center justify-center transition-colors"
                            title="Save schedule"
                          >
                            <span className="material-symbols-outlined text-sm font-bold">check</span>
                          </button>
                        </div>
                      ) : (
                        !isEditing && (
                          <button
                            type="button"
                            onClick={() => setIsEditingSchedule(true)}
                            className="p-1.5 hover:bg-slate-100 text-primary rounded-full cursor-pointer flex items-center justify-center transition-colors border border-outline-variant/30"
                            title="Edit schedule"
                          >
                            <span className="material-symbols-outlined text-[16px]">edit</span>
                          </button>
                        )
                      )
                    )}
                  </div>
                </div>
                
                {!isPeerProfile && (isEditing || isEditingSchedule) ? (
                  <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                    {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                      <div key={day} className="flex flex-col gap-1.5 text-left">
                        <label className="text-xs font-bold text-on-surface-variant uppercase">{day}</label>
                        <input
                          type="text"
                          value={localSchedule[day as keyof typeof localSchedule] || ""}
                          onChange={(e) => setLocalSchedule({
                            ...localSchedule,
                            [day]: e.target.value
                          })}
                          placeholder="e.g. 10am - 12pm or -"
                          className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-xs outline-none focus:ring-1 focus:ring-primary focus:bg-white transition-all"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <div className="grid grid-cols-5 gap-2 text-center mb-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => (
                        <div key={day} className="font-label-md text-label-md text-on-surface-variant font-semibold">{day}</div>
                      ))}
                    </div>
                    
                    <div className="grid grid-cols-5 gap-2">
                      {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day) => {
                        const slot = activeSchedule[day as keyof typeof activeSchedule];
                        const isEmpty = !slot || slot.trim() === "-";
                        return (
                          <div key={day} className="flex flex-col gap-2">
                            {isEmpty ? (
                              <div className="bg-slate-50 text-slate-400 font-caption text-caption p-2 rounded-lg text-center border border-dashed border-slate-200">-</div>
                            ) : (
                              <div className="bg-primary-fixed text-primary font-caption text-caption p-2 rounded-lg text-center font-bold">{slot}</div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>

              {/* Recent Reviews */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <h3 className="font-headline-md text-headline-md text-on-surface mb-stack-md flex items-center gap-2 font-bold">
                  <span className="material-symbols-outlined text-primary">star_rate</span>
                  Recent Reviews
                </h3>
                
                <div className="flex flex-col gap-stack-md">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-slate-50 p-stack-md rounded-lg border border-slate-200">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-3">
                          <img alt={review.name} className="w-8 h-8 rounded-full object-cover" src={review.avatar} />
                          <div>
                            <p className="font-label-md text-label-md text-on-surface font-semibold">{review.name}</p>
                            <p className="font-caption text-caption text-on-surface-variant text-[11px]">{review.swapType}</p>
                          </div>
                        </div>
                        <div className="flex text-[#f59e0b]">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={`material-symbols-outlined text-sm ${
                                i < review.rating ? "icon-fill" : "text-slate-300"
                              }`}
                              style={i < review.rating ? { fontVariationSettings: "'FILL' 1" } : undefined}
                            >
                              star
                            </span>
                          ))}
                        </div>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface text-sm">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* TAB CONTENT: CREDITS & WALLET */}
          {!isPeerProfile && activeTab === "credits" && (
            <div className="flex flex-col gap-stack-lg animate-[fadeIn_0.3s]">
              
              {/* Credit stats banner */}
              <div className="glass-panel rounded-xl p-stack-lg bg-gradient-to-br from-primary/10 to-secondary/10 flex flex-col md:flex-row justify-between items-center gap-6 border-l-4 border-l-primary">
                <div>
                  <h3 className="font-headline-md text-headline-md font-bold text-on-surface mb-1">Knowledge Tokens Wallet</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Credits earned by teaching can be spent to request swaps.</p>
                </div>
                
                <div className="bg-white px-6 py-4 rounded-xl shadow-sm border border-slate-200 text-center min-w-[160px]">
                  <p className="font-caption text-caption text-outline mb-1 uppercase font-bold text-[10px]">Your Balance</p>
                  <p className="font-display-lg text-primary font-extrabold text-3xl">{user.creditBalance} Credits</p>
                  <button
                    onClick={handleClaimCredits}
                    className="mt-3 bg-secondary text-white font-label-md text-caption py-1.5 px-3 rounded-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer shadow-sm w-full"
                  >
                    Claim Daily Reward (+15)
                  </button>
                </div>
              </div>

              {/* Buy credits packages */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <h3 className="font-headline-md text-headline-md font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">storefront</span>
                  Instant Credits Refill
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
                  <div className="border border-slate-200 rounded-xl p-stack-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow bg-slate-50">
                    <div>
                      <p className="font-label-md font-bold text-on-surface text-base">Starter Pack</p>
                      <p className="font-display-lg text-primary font-extrabold text-2xl my-2">50 Credits</p>
                    </div>
                    <button
                      onClick={() => handleBuyCredits(50, "$4.99")}
                      className="bg-primary text-on-primary py-2 rounded-lg font-label-md text-caption shadow-sm hover:opacity-95 cursor-pointer mt-4"
                    >
                      Refill $4.99
                    </button>
                  </div>
                  
                  <div className="border-2 border-primary rounded-xl p-stack-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow bg-white relative">
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-on-primary text-[10px] uppercase font-bold py-0.5 px-2.5 rounded-full">Popular</span>
                    <div>
                      <p className="font-label-md font-bold text-on-surface text-base mt-1">Study Bundle</p>
                      <p className="font-display-lg text-primary font-extrabold text-2xl my-2">120 Credits</p>
                    </div>
                    <button
                      onClick={() => handleBuyCredits(120, "$9.99")}
                      className="bg-primary text-on-primary py-2 rounded-lg font-label-md text-caption shadow-sm hover:opacity-95 cursor-pointer mt-4"
                    >
                      Refill $9.99
                    </button>
                  </div>
                  
                  <div className="border border-slate-200 rounded-xl p-stack-sm text-center flex flex-col justify-between hover:shadow-md transition-shadow bg-slate-50">
                    <div>
                      <p className="font-label-md font-bold text-on-surface text-base">Elite Scholar</p>
                      <p className="font-display-lg text-primary font-extrabold text-2xl my-2">300 Credits</p>
                    </div>
                    <button
                      onClick={() => handleBuyCredits(300, "$19.99")}
                      className="bg-primary text-on-primary py-2 rounded-lg font-label-md text-caption shadow-sm hover:opacity-95 cursor-pointer mt-4"
                    >
                      Refill $19.99
                    </button>
                  </div>
                </div>
              </div>

              {/* Transactions Ledger */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <h3 className="font-headline-md text-headline-md font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">history</span>
                  Transaction History
                </h3>
                <div className="overflow-hidden border border-slate-200 rounded-xl">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-on-surface-variant font-label-md">
                        <th className="py-2.5 px-4">Date</th>
                        <th className="py-2.5 px-4">Description</th>
                        <th className="py-2.5 px-4 text-right">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="text-sm font-body-md text-on-surface">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                          <td className="py-3 px-4 text-on-surface-variant text-xs">{tx.date}</td>
                          <td className="py-3 px-4 font-medium">{tx.description}</td>
                          <td className={`py-3 px-4 text-right font-bold ${tx.amount > 0 ? "text-green-600" : "text-red-500"}`}>
                            {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENT: ACCOUNT SETTINGS */}
          {!isPeerProfile && activeTab === "settings" && (
            <div className="flex flex-col gap-stack-lg animate-[fadeIn_0.3s]">
              
              {/* Preferences Toggles */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <h3 className="font-headline-md text-headline-md font-bold mb-6 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">settings_applications</span>
                  App Preferences
                </h3>
                
                <div className="space-y-6">
                  {/* Email Notif */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-label-md font-bold text-on-surface">Email Notifications</h4>
                      <p className="font-caption text-caption text-on-surface-variant max-w-sm mt-0.5">Receive reminders for booked study sessions and new matching recommendations.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emailNotif}
                        onChange={() => setEmailNotif(!emailNotif)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  
                  <hr className="border-slate-200/60" />

                  {/* Push Notif */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-label-md font-bold text-on-surface">Browser Push Notifications</h4>
                      <p className="font-caption text-caption text-on-surface-variant max-w-sm mt-0.5">Get notified instantly when matches send you a direct chat message.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={pushNotif}
                        onChange={() => setPushNotif(!pushNotif)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                  
                  <hr className="border-slate-200/60" />

                  {/* Dark Mode */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-label-md font-bold text-on-surface">Dark Theme (Simulated)</h4>
                      <p className="font-caption text-caption text-on-surface-variant max-w-sm mt-0.5">Enable dark interface accents and background gradients.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={darkMode}
                        onChange={() => setDarkMode(!darkMode)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>

                  <hr className="border-slate-200/60" />

                  {/* Public Profile */}
                  <div className="flex justify-between items-center">
                    <div>
                      <h4 className="font-label-md font-bold text-on-surface">Public Directory Visibility</h4>
                      <p className="font-caption text-caption text-on-surface-variant max-w-sm mt-0.5">Allow other students on campus to find you in the Explore Skills section.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={publicProfile}
                        onChange={() => setPublicProfile(!publicProfile)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Password resetting */}
              <div className="glass-panel rounded-xl p-stack-lg bg-white shadow-sm">
                <h3 className="font-headline-md text-headline-md font-bold mb-4 flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">vpn_key</span>
                  Security settings
                </h3>
                <form onSubmit={handlePasswordSubmit} className="space-y-4 max-w-md">
                  <div>
                    <label className="block text-xs font-bold text-on-surface-variant mb-1">New password</label>
                    <input
                      type="password"
                      placeholder="Enter new password (min. 6 chars)"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="w-full p-2 bg-slate-100 border border-slate-200 rounded-lg text-sm outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>
                  <button
                    type="submit"
                    className="bg-primary text-on-primary py-2.5 px-6 rounded-xl font-label-md text-label-md hover:opacity-90 active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    Change password
                  </button>
                  
                  {showPasswordSuccess && (
                    <div className="p-3 bg-green-50 text-green-700 rounded-lg text-xs font-semibold animate-[fadeIn_0.3s] border border-green-200 flex items-center gap-2">
                      <span className="material-symbols-outlined text-sm">check_circle</span>
                      Password changed successfully! (Demo simulated)
                    </div>
                  )}
                </form>
              </div>

            </div>
          )}

        </div>
      </div>
    </DashboardLayout>
  );
}
