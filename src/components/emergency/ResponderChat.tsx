"use client";

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, ShieldCheck, User } from "lucide-react";
import { getSocket } from "@/src/services/socket.services";
import { getUserInfo } from "@/src/services/auth.services";

interface ChatMessage {
  helpId: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  message: string;
  timestamp: string;
}

export default function ResponderChat({ helpId }: { helpId: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputMsg, setInputMsg] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const user = getUserInfo();

  useEffect(() => {
    const socket = getSocket();

    // Join the emergency task channel
    socket.emit("emergency:join_room", {
      helpId,
      userId: user?.id,
      role: user?.role,
    });

    // Listen for incoming chat messages
    const handleIncomingMessage = (payload: ChatMessage) => {
      if (payload.helpId === helpId) {
        setMessages((prev) => [...prev, payload]);
      }
    };

    socket.on("emergency:chat_message", handleIncomingMessage);

    return () => {
      socket.off("emergency:chat_message", handleIncomingMessage);
    };
  }, [helpId, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || !user) return;

    const socket = getSocket();
    socket.emit("emergency:chat_message", {
      helpId,
      senderId: user.id,
      senderName: user.name || `${user.firstName || ""} ${user.lastName || ""}`.trim() || "User",
      senderRole: user.role,
      message: inputMsg.trim(),
    });

    setInputMsg("");
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-80 overflow-hidden">
      <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MessageSquare className="w-4 h-4 text-teal-400" />
          <span className="text-xs font-bold uppercase tracking-wider">
            Live Emergency Channel
          </span>
        </div>
        <span className="text-[10px] bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded font-mono">
          Help #{helpId.slice(0, 8)}
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/50 text-xs">
        {messages.length === 0 ? (
          <div className="text-center text-slate-400 py-8 space-y-1">
            <ShieldCheck className="w-6 h-6 mx-auto text-teal-500" />
            <p className="font-semibold text-slate-600">Secure Direct Line Active</p>
            <p className="text-[11px]">Send updates, landmarks, or medical notes here.</p>
          </div>
        ) : (
          messages.map((msg, idx) => {
            const isMe = msg.senderId === user?.id;
            return (
              <div
                key={idx}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <span className="text-[10px] text-slate-400 mb-0.5 px-1 font-semibold">
                  {isMe ? "You" : `${msg.senderName} (${msg.senderRole})`}
                </span>
                <div
                  className={`max-w-xs p-2.5 rounded-2xl ${
                    isMe
                      ? "bg-teal-600 text-white rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  <p className="leading-relaxed">{msg.message}</p>
                </div>
                <span className="text-[9px] text-slate-400 mt-0.5 px-1 font-mono">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Chat Input */}
      <form onSubmit={handleSendMessage} className="p-2 border-t border-slate-200 bg-white flex gap-2">
        <input
          type="text"
          value={inputMsg}
          onChange={(e) => setInputMsg(e.target.value)}
          placeholder="Type message to responder/patient..."
          className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:outline-none"
        />
        <button
          type="submit"
          className="px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
