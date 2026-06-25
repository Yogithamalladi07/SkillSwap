"use client";

import { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import DashboardLayout from "@/components/DashboardLayout";
import { useUser, Message, Chat } from "@/components/user-context";

export default function ChatPage() {
  const { user, chats, addChatMessage, acceptBookingFromChat, isHydrated } = useUser();
  const [activeChatId, setActiveChatId] = useState("1");
  const [inputText, setInputText] = useState("");
  const [showMobileChat, setShowMobileChat] = useState(false);
  const historyEndRef = useRef<HTMLDivElement>(null);

  const searchParams = useSearchParams();
  const chatIdParam = searchParams.get("id");

  useEffect(() => {
    if (chatIdParam) {
      setActiveChatId(chatIdParam);
      setShowMobileChat(true);
    }
  }, [chatIdParam]);

  const activeChat = chats.find((c) => c.id === activeChatId) || chats[0];

  useEffect(() => {
    if (activeChat && activeChat.messages) {
      historyEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeChat?.messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    addChatMessage(activeChatId, inputText.trim());
    setInputText("");
  };

  if (!isHydrated) {
    return (
      <DashboardLayout>
        <div className="flex-grow flex items-center justify-center h-full min-h-[50vh]">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    );
  }

  // Handle case where no chats exist
  if (!activeChat) {
    return (
      <DashboardLayout>
        <div className="flex-grow flex items-center justify-center h-full text-center p-8">
          <p className="text-on-surface-variant font-body-md">No conversations started yet.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="flex-grow flex overflow-hidden h-full rounded-xl bg-white border border-slate-200 mt-4 shadow-sm mb-16 lg:mb-0">
        
        {/* Contact List */}
        <div className={`w-full md:w-80 border-r border-slate-200 flex flex-col bg-surface h-full ${showMobileChat ? "hidden md:flex" : "flex"}`}>
          <div className="p-stack-md border-b border-slate-200 text-left">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-stack-sm font-semibold">Messages</h2>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
              <input
                className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2 font-body-md text-body-md text-on-surface focus:ring-1 focus:ring-primary focus:bg-white transition-all outline-none"
                placeholder="Search chats..."
                type="text"
              />
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto chat-scroll">
            {chats.map((chat) => (
              <div
                key={chat.id}
                onClick={() => {
                  setActiveChatId(chat.id);
                  setShowMobileChat(true);
                }}
                className={`p-stack-md flex items-center gap-stack-sm cursor-pointer border-l-4 transition-colors ${
                  chat.id === activeChatId
                    ? "bg-slate-100 border-primary"
                    : "hover:bg-slate-50 border-transparent"
                }`}
              >
                <div className="relative shrink-0">
                  <img alt={chat.name} className="w-12 h-12 rounded-full object-cover" src={chat.avatar} />
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div className="flex-grow min-w-0 text-left">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-label-md text-label-md text-on-surface truncate font-semibold">{chat.name}</h3>
                    <span className="font-caption text-caption text-outline text-[10px]">{chat.lastMessageTime}</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant text-xs truncate animate-[fadeIn_0.3s]">
                    {chat.lastMessage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className={`flex-col flex-grow bg-white relative h-full ${showMobileChat ? "flex" : "hidden md:flex"}`}>
          {/* Header */}
          <div className="h-20 border-b border-slate-200 flex items-center justify-between px-stack-lg shrink-0 text-left">
            <div className="flex items-center gap-stack-md">
              <button 
                onClick={() => setShowMobileChat(false)}
                className="md:hidden p-2 -ml-2 mr-1 hover:bg-slate-100 rounded-full cursor-pointer flex items-center justify-center"
              >
                <span className="material-symbols-outlined block">arrow_back</span>
              </button>
              <img alt={activeChat.name} className="w-12 h-12 rounded-full object-cover" src={activeChat.avatar} />
              <div>
                <h2 className="font-headline-md text-headline-md text-on-surface text-base font-semibold">{activeChat.name}</h2>
                <div className="flex items-center gap-1">
                  <div className={`w-2 h-2 rounded-full ${activeChat.online ? "bg-green-500" : "bg-slate-400"}`}></div>
                  <span className="font-caption text-caption text-on-surface-variant text-xs">
                    {activeChat.online ? "Online" : "Offline"} • {activeChat.role}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-stack-sm text-outline">
              <button className="p-2 hover:text-primary hover:bg-slate-100 rounded-full cursor-pointer transition-colors block">
                <span className="material-symbols-outlined block">videocam</span>
              </button>
              <button className="p-2 hover:text-primary hover:bg-slate-100 rounded-full cursor-pointer transition-colors block">
                <span className="material-symbols-outlined block">more_vert</span>
              </button>
            </div>
          </div>

          {/* History */}
          <div className="flex-grow overflow-y-auto p-stack-lg chat-scroll bg-slate-50 flex flex-col gap-stack-md">
            <div className="text-center my-stack-sm shrink-0">
              <span className="font-caption text-caption text-outline bg-white px-3 py-1 rounded-full border border-slate-200">Today</span>
            </div>

            {activeChat.messages.map((message) => {
              if (message.isSystem) {
                return (
                  <div key={message.id} className="self-center max-w-md w-full my-stack-md text-center animate-[fadeIn_0.3s]">
                    <div className="glass-panel p-stack-md rounded-xl border-l-4 border-l-secondary-container message-shadow bg-white text-left">
                      <span className="material-symbols-outlined text-secondary-container mb-2 text-3xl block" style={{ fontVariationSettings: "'FILL' 1" }}>
                        event_available
                      </span>
                      <h4 className="font-label-md text-label-md text-on-surface mb-1 font-semibold">{message.systemSubject}</h4>
                      <p className="font-body-md text-body-md text-on-surface-variant text-xs mb-3">{message.systemText}</p>
                      <button
                        onClick={() => acceptBookingFromChat(
                          activeChat.id,
                          message.id,
                          message.systemSubject || "React.js Mentorship",
                          activeChat.name,
                          activeChat.avatar
                        )}
                        className="w-full bg-primary text-on-primary font-label-md text-label-md py-2.5 rounded-lg hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer shadow-sm flex items-center justify-center gap-2"
                      >
                        <span className="material-symbols-outlined text-sm">check_circle</span>
                        Accept Swap Request (-20 Credits)
                      </button>
                    </div>
                  </div>
                );
              }

              const isUser = message.sender === "user";
              return (
                <div
                  key={message.id}
                  className={`flex items-end gap-stack-sm max-w-[80%] ${
                    isUser ? "self-end flex-row-reverse" : "self-start"
                  }`}
                >
                  <img
                    alt={isUser ? "You" : activeChat.name}
                    className="w-8 h-8 rounded-full object-cover mb-1 shrink-0"
                    src={isUser ? user.avatar : activeChat.avatar}
                  />
                  <div className={`flex flex-col ${isUser ? "items-end" : "items-start"} text-left`}>
                    <div
                      className={`p-stack-md rounded-2xl text-body-md font-body-md max-w-full break-words shadow-sm ${
                        isUser
                          ? "bg-primary text-on-primary rounded-br-none"
                          : "bg-white text-on-surface rounded-bl-none border border-slate-200"
                      }`}
                    >
                      {message.text}
                    </div>
                    <span className="font-caption text-caption text-outline text-[10px] mt-1 px-1 block">{message.time}</span>
                  </div>
                </div>
              );
            })}
            <div ref={historyEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSendMessage} className="p-stack-md bg-white border-t border-slate-200 shrink-0">
            <div className="flex items-center gap-stack-sm bg-slate-100 rounded-2xl p-2 border border-transparent focus-within:border-primary focus-within:bg-white transition-all">
              <button type="button" className="p-2 text-outline hover:text-primary transition-colors cursor-pointer">
                <span className="material-symbols-outlined block">add_circle</span>
              </button>
              <input
                className="flex-grow bg-transparent border-none outline-none font-body-md text-body-md text-on-surface px-2"
                placeholder="Type a message..."
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
              <button type="submit" className="bg-primary text-on-primary p-2 rounded-xl shadow-md hover:opacity-90 transition-opacity flex items-center justify-center cursor-pointer shrink-0">
                <span className="material-symbols-outlined block">send</span>
              </button>
            </div>
          </form>
        </div>

      </div>
    </DashboardLayout>
  );
}
