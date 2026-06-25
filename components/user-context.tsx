"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

const isSupabaseConfigured = !!(
  process.env.NEXT_PUBLIC_SUPABASE_URL && 
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("your-supabase-project-id") &&
  !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder-project") &&
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("your-anon-key-here") &&
  !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.includes("placeholder-key")
);

export interface UserProfile {
  name: string;
  email: string;
  bio: string;
  major: string;
  year: string;
  avatar: string;
  loggedIn: boolean;
  creditBalance: number;
}

export interface BookingRequest {
  id: string;
  category: "STEM" | "Arts" | "Language" | "Music";
  subject: string;
  time: string;
  peer: string;
  avatar: string;
  bgColor: string;
  textColor: string;
  status: "pending" | "accepted";
}

export interface Message {
  id: string;
  sender: "user" | "peer";
  text: string;
  time: string;
  isSystem?: boolean;
  systemSubject?: string;
  systemText?: string;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  role: string;
  online: boolean;
  lastMessage: string;
  lastMessageTime: string;
  messages: Message[];
}

export interface CreditTransaction {
  id: string;
  description: string;
  amount: number; // positive for earn, negative for spend
  date: string;
  type: "earn" | "spend";
}

interface UserContextType {
  user: UserProfile;
  bookings: BookingRequest[];
  chats: Chat[];
  transactions: CreditTransaction[];
  isHydrated: boolean;
  login: (email: string, password?: string) => Promise<void>;
  signup: (fullName: string, email: string, password?: string) => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (profile: Partial<UserProfile>) => Promise<void>;
  addBooking: (booking: Omit<BookingRequest, "id" | "status">) => Promise<void>;
  acceptBookingFromChat: (chatId: string, messageId: string, subject: string, peerName: string, peerAvatar: string) => Promise<void>;
  addChatMessage: (chatId: string, text: string) => Promise<void>;
  addCredits: (amount: number, description: string) => Promise<void>;
}

const defaultUser: UserProfile = {
  name: "Alex Chen",
  email: "alex.chen@university.edu",
  bio: "Passionate about full-stack development and UI/UX. Looking to trade coding help for Spanish lessons!",
  major: "Computer Science",
  year: "3rd Year Student",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDEroQYAzbhSs3yZFX-vSb9BEKwPKCiGNGhBnbHrtI6WyoCwZR3dFp8UO1hSUT4WxrEijMbU0PvIKJjcYPNp2WvPmpuU2TKKwT5MXR8a61E1pHkTG4yJNnT_byqy-p-gUPhorkkLlKOypBCfeEnR5LkzdlAHFdUx6qUAkMNCUJrmmM5tkfNIBWf3x_UlffKe1N4NAXfgA_xVZ-SZycglnprr_nMqfZdcj96RbPJd_wYZkMJ3CoJdcvQqpIXREtlO_MtbnY-QVBpZg8",
  loggedIn: false,
  creditBalance: 120,
};

const defaultBookings: BookingRequest[] = [
  {
    id: "p1",
    category: "STEM",
    subject: "Advanced Calculus Tutor",
    time: "Tomorrow, 2 PM",
    peer: "Alex M.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDzrJv_AbLDkOQRrn3QwsOM01GyZGBXvwQONGpicBHsXXfbvP9lZQMAh3H_irLkMtLFTBq5UvUfvddYkMYl0Wv0sqNe4OktEurbjwfkyVjzI1KdEBPfvZ9DKCbCMx8rJQqAhou5eeOLTwemF-VbOwYurhBj_lbsVGdogg6-5dWR6IxPe_lfQFW9ed2rTDnd4W9DyYy5kFFRRur1AJf3Ifeynuj4GBB9JKIrDqVwsZ3lVZAJs5mrVPPtlm1uw1J7jgeSClCH1eCNOfg",
    bgColor: "bg-blue-100 text-blue-800",
    textColor: "text-blue-800",
    status: "pending",
  },
  {
    id: "a1",
    category: "Arts",
    subject: "Graphic Design Basics",
    time: "Oct 12, 10 AM",
    peer: "Sarah J.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuArAU56RJU4YYL0DdPEskGWSfpcxK1Z-C0f1s6yv2dzChdaKaZ_9Ayv0v-YmBX9N3NqtBhk5SaJ9CGVvLplb8LREwSVd4i9HWNxRQ8jOUPBuDpXY45V56P3JyWxKtNlOXY2lYjqRy8h5CfA_7PZVas3tE7X0TDDPn5M2F2vah61WyeSbXNFog_CBgrkVQ3unj4jAJzXhuYcQCrSyLfaKMdCWudLdFCFdtfN4x9uDjadMjIaS6w29fmqVDrHOuK60YHhyu2jN9spm_I",
    bgColor: "bg-purple-100 text-purple-800",
    textColor: "text-purple-800",
    status: "accepted",
  },
  {
    id: "a2",
    category: "Language",
    subject: "Conversational Spanish",
    time: "Oct 15, 4 PM",
    peer: "Mateo L.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTz9nHSLcIkr52nNKg7_DHg41QNt10FKF1HmkoM5ujufUkeUduGZx6vkamDpmeNnmhszvQJOnWrz09ih60_KjeGaoCwOfN7fXLFMI4u7UNkgMJEKijlTN25oc39V1equPSZPEgc-qip8YdEXTudEB7qFdtPBRnZuBT8JwPsvI6742Qx18Z_W9MCLd_LoJGyDySeVQlyxO4ogDRF_j2_I2uazcnxTtiEKQE6TSm2nkRqq8966tntmfnNxlF_NzTp3a0X-KOL05j0hk",
    bgColor: "bg-orange-100 text-orange-800",
    textColor: "text-orange-800",
    status: "accepted",
  },
];

const defaultChats: Chat[] = [
  {
    id: "1",
    name: "Sarah J.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc-9s646ABkJuxXtWaO1fsq66gTwRd1DsvS2lip1GfssJ0lv9hMoEesqlP7QxU7357sb6UKl99fHuFddjONlLJ_TLZFx_Nf5nwmW5RbcvKbpPK1sFNbK5XmW0MUnxNzWVTCdIHe574JT1L6gvi6EiN4pHA0HLUfCWvuqU6CUbHNC68oQKOPvLDnnLSEsT352mmOwhQp0YdIdGv6tMwpUDGSBn9Fl9kh0NP4m8afJOag6DXeKNR6995gNBIRO76m0m5DciJu8_Pj8o",
    role: "React.js Swap",
    online: true,
    lastMessage: "Are we still on for the React session later?",
    lastMessageTime: "10:42 AM",
    messages: [
      {
        id: "m1",
        sender: "peer",
        text: "Hey! Are we still on for the React session later? I have a few specific questions about hooks.",
        time: "10:42 AM",
      },
      {
        id: "m2",
        sender: "peer",
        text: "Sarah is requesting a 1-hour swap session.",
        time: "10:43 AM",
        isSystem: true,
        systemSubject: "React.js Mentorship",
        systemText: "Sarah is requesting a 1-hour swap session.",
      },
      {
        id: "m3",
        sender: "user",
        text: "Yes, definitely! I've prepared some code examples for useEffect and custom hooks that we can walk through together.",
        time: "10:45 AM",
      },
    ],
  },
  {
    id: "2",
    name: "David K.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCry45o6my2891yXda_4eEx5jjJKRSRCzST0VO2DxO4smWc-_ON7iS004C5uxFYscUY8jPcwU8P3yfR6pV0X9LkNEAbIEu37zqjG6sltG8RztwH_KtHjGdJJE4XGRmkbVcRwWjLk1CydtR8FOPqq1I90JIhhQPELToJ_gsg9BJhFbBZ7MptC0kyxu9mI3JVE7YQdcysRCNfoGmENHT1i8fZW6HEqPBk0PQuBjXWZptzNfUTYuWcVvy_adecVzveTHTcs3rg10QN8X8",
    role: "UI/UX Swap",
    online: false,
    lastMessage: "Thanks for the feedback on my layout design!",
    lastMessageTime: "Yesterday",
    messages: [
      {
        id: "m4",
        sender: "user",
        text: "Hey David, here's my draft of the python program setup.",
        time: "4:15 PM",
      },
      {
        id: "m5",
        sender: "peer",
        text: "Looks great! Thanks for the feedback on my layout design!",
        time: "4:30 PM",
      },
    ],
  },
  {
    id: "3",
    name: "Elena R.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCsSjv2nU7qX1k0OrgPRbdhzf9ukO4GsP233aW1XqYP4cp3-PeCLMtWc_jPub3vd5KezHl2iVdg71qdnopbv6fTIvxVeygdaAhOYb4fcktCyPtC3sxTBrDD_H_X59SLv_b5pLLiO1qFtNB1VKXhJEFegBh0GNP0xgYYoFzbDf1NicW75NgIB3N_S8sROoQgVajEUw6ql3Pk9-sIpRptg0jZFopCw519A62urpxGeJ6QLOfhYo_XBzM6iIulsBXLQNT_Th2cWfsIkBg",
    role: "Spanish Swap",
    online: true,
    lastMessage: "I'd love to help you with Spanish conversational practice!",
    lastMessageTime: "9:15 AM",
    messages: [
      {
        id: "m6",
        sender: "peer",
        text: "Hola Alex! I saw you are looking for Spanish tutoring. I'd love to help you with Spanish conversational practice!",
        time: "9:15 AM",
      },
    ],
  },
  {
    id: "4",
    name: "Marcus T.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrv3EopNb-cMuAB_UWnlvj_DnI1JtIN-wGN6GHL3KfDNNN4-x_UqYBS1T92U3P8xAuYMsf5ScIMZpJpQyXO0wNLxY9j4oFs-QV05ST8Ev2owR17En-XnA0ccl-KHZR4yadoKthPL3SZL4cC9AcOftnHzy46TAlDLpdihTehTJCbr9tnoo6Zrs_HRw7LXo3PGFnGxGBSraq21p_4G8jfmKV5V-8GyJzM8jFW-HwNQtQ5aMwAixumVCupMRtJ9RXwiHnEAFEiHIl9Sw",
    role: "Calculus Swap",
    online: false,
    lastMessage: "Could you help me with Figma components?",
    lastMessageTime: "Monday",
    messages: [
      {
        id: "m7",
        sender: "peer",
        text: "Hi! I heard you are great at Figma. I'm struggling with auto-layout components. Could you help me with Figma components?",
        time: "Monday",
      },
    ],
  },
  {
    id: "5",
    name: "Chloe W.",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuArAU56RJU4YYL0DdPEskGWSfpcxK1Z-C0f1s6yv2dzChdaKaZ_9Ayv0v-YmBX9N3NqtBhk5SaJ9CGVvLplb8LREwSVd4i9HWNxRQ8jOUPBuDpXY45V56P3JyWxKtNlOXY2lYjqRy8h5CfA_7PZVas3tE7X0TDDPn5M2F2vah61WyeSbXNFog_CBgrkVQ3unj4jAJzXhuYcQCrSyLfaKMdCWudLdFCFdtfN4x9uDjadMjIaS6w29fmqVDrHOuK60YHhyu2jN9spm_I",
    role: "Music Swap",
    online: true,
    lastMessage: "Hey, I can teach you basic piano or violin!",
    lastMessageTime: "10:00 AM",
    messages: [
      {
        id: "m8",
        sender: "peer",
        text: "Hey, I can teach you basic piano or violin! Let me know when you are free.",
        time: "10:00 AM",
      },
    ],
  },
];

const defaultTransactions: CreditTransaction[] = [
  {
    id: "t1",
    description: "Taught Python Basics to David M.",
    amount: 30,
    date: "2024-10-10",
    type: "earn",
  },
  {
    id: "t2",
    description: "Learned Figma Prototyping from Sarah J.",
    amount: -20,
    date: "2024-10-09",
    type: "spend",
  },
  {
    id: "t3",
    description: "Daily Attendance Reward",
    amount: 10,
    date: "2024-10-08",
    type: "earn",
  },
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [bookings, setBookings] = useState<BookingRequest[]>(defaultBookings);
  const [chats, setChats] = useState<Chat[]>(defaultChats);
  const [transactions, setTransactions] = useState<CreditTransaction[]>(defaultTransactions);
  const [isHydrated, setIsHydrated] = useState(false);

  // Sync profile helper
  const syncProfile = async (userId: string, email: string, defaultName?: string) => {
    const { data: existingProfile, error: fetchError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (fetchError || !existingProfile) {
      const newProfile = {
        id: userId,
        name: defaultName || email.split("@")[0].split(".").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" "),
        email,
        bio: "Bio not set yet.",
        major: "Computer Science",
        year: "1st Year Student",
        avatar: defaultUser.avatar,
        credit_balance: 120,
      };

      const { error: insertError } = await supabase.from("profiles").insert([newProfile]);
      
      if (!insertError) {
        setUser({
          name: newProfile.name,
          email: newProfile.email,
          bio: newProfile.bio,
          major: newProfile.major,
          year: newProfile.year,
          avatar: newProfile.avatar,
          loggedIn: true,
          creditBalance: newProfile.credit_balance,
        });
      }
    } else {
      setUser({
        name: existingProfile.name,
        email: existingProfile.email,
        bio: existingProfile.bio,
        major: existingProfile.major,
        year: existingProfile.year,
        avatar: existingProfile.avatar,
        loggedIn: true,
        creditBalance: existingProfile.credit_balance,
      });
    }
  };

  // Seeding/Loading Database values
  const loadSupabaseData = async (userId: string) => {
    // 1. Load bookings
    const { data: bookingsData } = await supabase
      .from("bookings")
      .select("*")
      .eq("user_id", userId)
      .order("id", { ascending: false });

    if (bookingsData) {
      setBookings(bookingsData.map(b => ({
        id: b.id,
        category: b.category,
        subject: b.subject,
        time: b.time,
        peer: b.peer_name,
        avatar: b.peer_avatar,
        bgColor: b.bg_color,
        textColor: b.text_color,
        status: b.status,
      })));
    } else {
      setBookings([]);
    }

    // 2. Load transactions
    const { data: txData } = await supabase
      .from("transactions")
      .select("*")
      .eq("user_id", userId)
      .order("id", { ascending: false });

    if (txData) {
      setTransactions(txData.map(t => ({
        id: t.id,
        description: t.description,
        amount: t.amount,
        date: t.date,
        type: t.type,
      })));
    } else {
      setTransactions([]);
    }

    // 3. Load chats (seed defaults if empty in DB to keep presentation data populated)
    let { data: chatsData } = await supabase.from("chats").select("*");
    if (chatsData && chatsData.length === 0) {
      const defaultChatsSeed = [
        {
          id: "1",
          name: "Sarah J.",
          avatar: defaultChats[0].avatar,
          role: "React.js Swap",
          online: true,
          last_message: "Are we still on for the React session later?",
          last_message_time: "10:42 AM",
        },
        {
          id: "2",
          name: "David K.",
          avatar: defaultChats[1].avatar,
          role: "UI/UX Swap",
          online: false,
          last_message: "Thanks for the feedback on my layout design!",
          last_message_time: "Yesterday",
        },
        {
          id: "3",
          name: "Elena R.",
          avatar: defaultChats[2].avatar,
          role: "Spanish Swap",
          online: true,
          last_message: "I'd love to help you with Spanish conversational practice!",
          last_message_time: "9:15 AM",
        },
        {
          id: "4",
          name: "Marcus T.",
          avatar: defaultChats[3].avatar,
          role: "Calculus Swap",
          online: false,
          last_message: "Could you help me with Figma components?",
          last_message_time: "Monday",
        },
        {
          id: "5",
          name: "Chloe W.",
          avatar: defaultChats[4].avatar,
          role: "Music Swap",
          online: true,
          last_message: "Hey, I can teach you basic piano or violin!",
          last_message_time: "10:00 AM",
        }
      ];
      await supabase.from("chats").insert(defaultChatsSeed);
      
      const defaultMessagesSeed = [
        {
          id: "m1",
          chat_id: "1",
          sender: "peer",
          text: "Hey! Are we still on for the React session later? I have a few specific questions about hooks.",
          time: "10:42 AM",
          is_system: false,
        },
        {
          id: "m2",
          chat_id: "1",
          sender: "peer",
          text: "Sarah is requesting a 1-hour swap session.",
          time: "10:43 AM",
          is_system: true,
          system_subject: "React.js Mentorship",
          system_text: "Sarah is requesting a 1-hour swap session.",
        },
        {
          id: "m3",
          chat_id: "1",
          sender: "user",
          text: "Yes, definitely! I've prepared some code examples for useEffect and custom hooks that we can walk through together.",
          time: "10:45 AM",
          is_system: false,
        },
        {
          id: "m4",
          chat_id: "2",
          sender: "user",
          text: "Hey David, here's my draft of the python program setup.",
          time: "4:15 PM",
          is_system: false,
        },
        {
          id: "m5",
          chat_id: "2",
          sender: "peer",
          text: "Looks great! Thanks for the feedback on my layout design!",
          time: "4:30 PM",
          is_system: false,
        },
        {
          id: "m6",
          chat_id: "3",
          sender: "peer",
          text: "Hola Alex! I saw you are looking for Spanish tutoring. I'd love to help you with Spanish conversational practice!",
          time: "9:15 AM",
          is_system: false,
        },
        {
          id: "m7",
          chat_id: "4",
          sender: "peer",
          text: "Hi! I heard you are great at Figma. I'm struggling with auto-layout components. Could you help me with Figma components?",
          time: "Monday",
          is_system: false,
        },
        {
          id: "m8",
          chat_id: "5",
          sender: "peer",
          text: "Hey, I can teach you basic piano or violin! Let me know when you are free.",
          time: "10:00 AM",
          is_system: false,
        }
      ];
      await supabase.from("chat_messages").insert(defaultMessagesSeed);
      const { data: refetched } = await supabase.from("chats").select("*");
      chatsData = refetched;
    }

    if (chatsData) {
      const loadedChats: Chat[] = [];
      for (const c of chatsData) {
        const { data: msgData } = await supabase
          .from("chat_messages")
          .select("*")
          .eq("chat_id", c.id)
          .order("id", { ascending: true });

        loadedChats.push({
          id: c.id,
          name: c.name,
          avatar: c.avatar,
          role: c.role,
          online: c.online,
          lastMessage: c.last_message || "",
          lastMessageTime: c.last_message_time || "",
          messages: msgData ? msgData.map(m => ({
            id: m.id,
            sender: m.sender,
            text: m.text,
            time: m.time,
            isSystem: m.is_system,
            systemSubject: m.system_subject,
            systemText: m.system_text,
          })) : [],
        });
      }
      setChats(loadedChats);
    }
  };

  // Mount logic (Load from Supabase if configured, otherwise localStorage)
  useEffect(() => {
    if (!isSupabaseConfigured) {
      if (typeof window !== "undefined") {
        const storedUser = localStorage.getItem("ss_user");
        const storedBookings = localStorage.getItem("ss_bookings");
        const storedChats = localStorage.getItem("ss_chats");
        const storedTransactions = localStorage.getItem("ss_transactions");

        if (storedUser) setUser(JSON.parse(storedUser));
        if (storedBookings) setBookings(JSON.parse(storedBookings));
        if (storedChats) setChats(JSON.parse(storedChats));
        if (storedTransactions) setTransactions(JSON.parse(storedTransactions));

        setIsHydrated(true);
      }
      return;
    }

    // Supabase Auth listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const { user: authUser } = session;
        await syncProfile(authUser.id, authUser.email || "", authUser.user_metadata?.full_name);
        await loadSupabaseData(authUser.id);
      } else {
        setUser({ ...defaultUser, loggedIn: false });
        setBookings([]);
        setChats([]);
        setTransactions([]);
        setIsHydrated(true);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Save changes to localStorage only if not using Supabase
  useEffect(() => {
    if (isHydrated && !isSupabaseConfigured) {
      localStorage.setItem("ss_user", JSON.stringify(user));
    }
  }, [user, isHydrated]);

  useEffect(() => {
    if (isHydrated && !isSupabaseConfigured) {
      localStorage.setItem("ss_bookings", JSON.stringify(bookings));
    }
  }, [bookings, isHydrated]);

  useEffect(() => {
    if (isHydrated && !isSupabaseConfigured) {
      localStorage.setItem("ss_chats", JSON.stringify(chats));
    }
  }, [chats, isHydrated]);

  useEffect(() => {
    if (isHydrated && !isSupabaseConfigured) {
      localStorage.setItem("ss_transactions", JSON.stringify(transactions));
    }
  }, [transactions, isHydrated]);

  // Real-time Chat Subscription
  useEffect(() => {
    if (!isSupabaseConfigured || !user.loggedIn) return;

    const channel = supabase
      .channel("chat-messages-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "chat_messages" },
        (payload) => {
          const newMsg = payload.new as any;
          setChats((prevChats) =>
            prevChats.map((c) => {
              if (c.id === newMsg.chat_id) {
                if (c.messages.some((m) => m.id === newMsg.id || (m.text === newMsg.text && m.time === newMsg.time && m.sender === newMsg.sender))) {
                  return c;
                }
                return {
                  ...c,
                  lastMessage: newMsg.text,
                  lastMessageTime: newMsg.time,
                  messages: [
                    ...c.messages,
                    {
                      id: newMsg.id,
                      sender: newMsg.sender,
                      text: newMsg.text,
                      time: newMsg.time,
                      isSystem: newMsg.is_system,
                      systemSubject: newMsg.system_subject,
                      systemText: newMsg.system_text,
                    },
                  ],
                };
              }
              return c;
            })
          );
        }
      )
      .on(
        "postgres_changes",
        { event: "DELETE", schema: "public", table: "chat_messages" },
        (payload) => {
          const deletedMsg = payload.old as any;
          setChats((prevChats) =>
            prevChats.map((c) => {
              return {
                ...c,
                messages: c.messages.filter((m) => m.id !== deletedMsg.id),
              };
            })
          );
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user.loggedIn]);

  const login = async (email: string, password = "password123") => {
    if (isSupabaseConfigured) {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          // Auto sign-up convenience for demo
          const { error: signUpError } = await supabase.auth.signUp({
            email,
            password,
          });
          if (signUpError) throw signUpError;
          return;
        }
        throw error;
      }
    } else {
      setUser((prev) => ({
        ...prev,
        name: email.split("@")[0].split(".").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" "),
        email: email,
        loggedIn: true,
      }));
    }
  };

  const signup = async (fullName: string, email: string, password = "password123") => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
          }
        }
      });
      if (error) throw error;
      if (data.user) {
        await syncProfile(data.user.id, email, fullName);
      }
    } else {
      setUser((prev) => ({
        ...prev,
        name: fullName,
        email: email,
        loggedIn: true,
        creditBalance: 120,
      }));
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    } else {
      setUser((prev) => ({
        ...prev,
        loggedIn: false,
      }));
    }
  };

  const updateProfile = async (profile: Partial<UserProfile>) => {
    if (isSupabaseConfigured) {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;
      if (!userId) return;

      const dbProfile: any = {};
      if (profile.name) dbProfile.name = profile.name;
      if (profile.bio) dbProfile.bio = profile.bio;
      if (profile.major) dbProfile.major = profile.major;
      if (profile.year) dbProfile.year = profile.year;
      if (profile.avatar) dbProfile.avatar = profile.avatar;

      await supabase.from("profiles").update(dbProfile).eq("id", userId);
      setUser((prev) => ({
        ...prev,
        ...profile,
      }));
    } else {
      setUser((prev) => ({
        ...prev,
        ...profile,
      }));
    }
  };

  const addBooking = async (newBooking: Omit<BookingRequest, "id" | "status">) => {
    if (isSupabaseConfigured) {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;
      if (!userId) return;

      const { data, error } = await supabase.from("bookings").insert([
        {
          user_id: userId,
          category: newBooking.category,
          subject: newBooking.subject,
          time: newBooking.time,
          peer_name: newBooking.peer,
          peer_avatar: newBooking.avatar,
          bg_color: newBooking.bgColor,
          text_color: newBooking.textColor,
          status: "pending",
        },
      ]).select();

      if (data && data[0]) {
        const added = data[0];
        setBookings((prev) => [
          {
            id: added.id,
            category: added.category,
            subject: added.subject,
            time: added.time,
            peer: added.peer_name,
            avatar: added.peer_avatar,
            bgColor: added.bg_color,
            textColor: added.text_color,
            status: added.status,
          },
          ...prev,
        ]);
      }
    } else {
      const booking: BookingRequest = {
        ...newBooking,
        id: `booking-${Date.now()}`,
        status: "pending",
      };
      setBookings((prev) => [booking, ...prev]);
    }
  };

  const acceptBookingFromChat = async (
    chatId: string,
    messageId: string,
    subject: string,
    peerName: string,
    peerAvatar: string
  ) => {
    if (isSupabaseConfigured) {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;
      if (!userId) return;

      // 1. Remove message from database
      await supabase.from("chat_messages").delete().eq("id", messageId);

      // 2. Update chat info
      const timeText = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      await supabase.from("chats").update({
        last_message: "Swap request accepted!",
        last_message_time: timeText,
      }).eq("id", chatId);

      // Local update to trigger UI re-renders for the chat list instantly
      setChats((prevChats) =>
        prevChats.map((c) => {
          if (c.id === chatId) {
            return {
              ...c,
              messages: c.messages.filter((m) => m.id !== messageId),
              lastMessage: "Swap request accepted!",
              lastMessageTime: timeText,
            };
          }
          return c;
        })
      );

      // 3. Add booking
      const category = subject.includes("React") ? "STEM" : "Arts";
      const { data: bookingData } = await supabase.from("bookings").insert([
        {
          user_id: userId,
          category,
          subject,
          time: "Scheduled (Check Calendar)",
          peer_name: peerName,
          peer_avatar: peerAvatar,
          bg_color: subject.includes("React") ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800",
          text_color: subject.includes("React") ? "text-blue-800" : "text-purple-800",
          status: "accepted",
        },
      ]).select();

      if (bookingData && bookingData[0]) {
        const added = bookingData[0];
        setBookings((prev) => [
          {
            id: added.id,
            category: added.category,
            subject: added.subject,
            time: added.time,
            peer: added.peer_name,
            avatar: added.peer_avatar,
            bgColor: added.bg_color,
            textColor: added.text_color,
            status: added.status,
          },
          ...prev,
        ]);
      }

      // 4. Spend 20 credits
      await addCredits(-20, `Learned ${subject} from ${peerName}`);
    } else {
      // Local fallback logic
      setChats((prevChats) =>
        prevChats.map((c) => {
          if (c.id === chatId) {
            return {
              ...c,
              messages: c.messages.filter((m) => m.id !== messageId),
              lastMessage: "Swap request accepted!",
              lastMessageTime: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            };
          }
          return c;
        })
      );

      const newBooking: BookingRequest = {
        id: `booking-${Date.now()}`,
        category: subject.includes("React") ? "STEM" : "Arts",
        subject: subject,
        time: "Scheduled (Check Calendar)",
        peer: peerName,
        avatar: peerAvatar,
        bgColor: subject.includes("React") ? "bg-blue-100 text-blue-800" : "bg-purple-100 text-purple-800",
        textColor: subject.includes("React") ? "text-blue-800" : "text-purple-800",
        status: "accepted",
      };
      setBookings((prev) => [newBooking, ...prev]);

      addCredits(-20, `Learned ${subject} from ${peerName}`);
    }
  };

  const addChatMessage = async (chatId: string, text: string) => {
    const timeText = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    if (isSupabaseConfigured) {
      // 1. Insert chat message
      await supabase.from("chat_messages").insert([
        {
          chat_id: chatId,
          sender: "user",
          text,
          time: timeText,
        },
      ]);
      // 2. Update chat summary
      await supabase.from("chats").update({
        last_message: text,
        last_message_time: timeText,
      }).eq("id", chatId);
    } else {
      const newMessage: Message = {
        id: `msg-${Date.now()}`,
        sender: "user",
        text,
        time: timeText,
      };

      setChats((prevChats) =>
        prevChats.map((c) => {
          if (c.id === chatId) {
            return {
              ...c,
              lastMessage: text,
              lastMessageTime: newMessage.time,
              messages: [...c.messages, newMessage],
            };
          }
          return c;
        })
      );
    }
  };

  const addCredits = async (amount: number, description: string) => {
    const updatedBalance = user.creditBalance + amount;

    if (isSupabaseConfigured) {
      const { data: authData } = await supabase.auth.getUser();
      const userId = authData.user?.id;
      if (!userId) return;

      // 1. Update credit balance
      await supabase.from("profiles").update({ credit_balance: updatedBalance }).eq("id", userId);
      setUser((prev) => ({
        ...prev,
        creditBalance: updatedBalance,
      }));

      // 2. Insert transaction log
      const { data } = await supabase.from("transactions").insert([
        {
          user_id: userId,
          description,
          amount,
          date: new Date().toISOString().split("T")[0],
          type: amount > 0 ? "earn" : "spend",
        },
      ]).select();

      if (data && data[0]) {
        const added = data[0];
        setTransactions((prev) => [
          {
            id: added.id,
            description: added.description,
            amount: added.amount,
            date: added.date,
            type: added.type,
          },
          ...prev,
        ]);
      }
    } else {
      setUser((prev) => ({
        ...prev,
        creditBalance: updatedBalance,
      }));

      const newTx: CreditTransaction = {
        id: `tx-${Date.now()}`,
        description,
        amount,
        date: new Date().toISOString().split("T")[0],
        type: amount > 0 ? "earn" : "spend",
      };
      setTransactions((prev) => [newTx, ...prev]);
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        bookings,
        chats,
        transactions,
        isHydrated,
        login,
        signup,
        logout,
        updateProfile,
        addBooking,
        acceptBookingFromChat,
        addChatMessage,
        addCredits,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
