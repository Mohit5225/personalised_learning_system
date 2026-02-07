"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChatLayout } from "@/components/chat/ChatLayout";
import { MessageBubble } from "@/components/chat/MessageBubble";
import { CinematicPlayer } from "@/components/chat/CinematicPlayer";
import { VivaInput } from "@/components/chat/VivaInput";
import { TypingIndicator } from "@/components/chat/TypingIndicator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

// Types
interface Message {
  id: string;
  role: "user" | "ai";
  content: string;
  timestamp: string;
  type?: "text" | "video"; // Support different message types
  videoUrl?: string;
  thumbnail?: string;
}

// Mock Data
const INITIAL_MESSAGES: Message[] = [
  {
    id: "1",
    role: "user",
    content: "Help me visualize the trajectory of a projectile with air resistance.",
    timestamp: "2:34 PM",
    type: "text",
  },
  {
    id: "2",
    role: "ai",
    content:
      "Certainly. When air resistance is considered, the trajectory is no longer a perfect parabola. The drag force opposes the velocity vector, causing the projectile to fall shorter and steeper than in a vacuum.",
    timestamp: "2:34 PM",
    type: "text",
  },
  {
    id: "3",
    role: "ai",
    content: "", // Content can be empty if it's just a video, or include text caption
    timestamp: "2:34 PM",
    type: "video",
    videoUrl:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnail:
      "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg",
  },
  {
    id: "4",
    role: "ai",
    content:
      "Notice how the horizontal velocity component decays over time due to drag, creating that asymmetrical arc. Would you like to adjust the drag coefficient?",
    timestamp: "2:35 PM",
    type: "text",
  },
];

// Mock API Response Generator
const generateAIResponse = async (input: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(
        `I've processed your request: "${input}". Here's a simulated advanced response. In a real application, this would be connected to a powerful AI model.`
      );
    }, 2000); // Simulate network delay
  });
};

export default function SocraticChatPage() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // 1. Add User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: content,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      type: "text",
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // 2. Simulate AI Response
    try {
      const responseContent = await generateAIResponse(content);

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: responseContent,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        type: "text",
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error("Failed to get AI response", error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleNewChat = () => {
    // Clear all messages and reset to empty state
    setMessages([]);
    setIsTyping(false);
  };

  return (
    <TooltipProvider delayDuration={300}>
      <ChatLayout
        chatInput={
          <VivaInput
            onSend={handleSendMessage}
            placeholder="Ask anything..."
            disabled={isTyping}
          />
        }
        onNewChat={handleNewChat}
      >
        <div className="space-y-6 w-full max-w-4xl mx-auto pb-4"> {/* Added pb-4 for spacing */}
          {/* Header timestamp/context */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <div className="h-px w-32 bg-linear-to-r from-transparent via-zinc-700 to-transparent" />
            <div className="px-6 py-2.5 rounded-full bg-zinc-900/60 border border-zinc-700/50 backdrop-blur-sm">
              <span className="text-[11px] text-zinc-400 font-mono tracking-wider">
                SESSION_ID: 0x8F2A • QUANTUM_MATH_ENGINE_ACTIVE
              </span>
            </div>
            <div className="h-px w-32 bg-linear-to-r from-transparent via-zinc-700 to-transparent" />
          </div>

          {/* Message List */}
          {messages.map((msg) => (
            <React.Fragment key={msg.id}>
              {msg.type === "video" ? (
                <CinematicPlayer
                  videoUrl={msg.videoUrl || ""}
                  thumbnail={msg.thumbnail || ""}
                />
              ) : (
                <MessageBubble
                  role={msg.role}
                  content={msg.content}
                  timestamp={msg.timestamp}
                />
              )}
            </React.Fragment>
          ))}

          {/* Typing Indicator */}
          <AnimatePresence>
            {isTyping && <TypingIndicator />}
          </AnimatePresence>

          {/* Invisible div for auto-scrolling */}
          <div ref={scrollRef} />
        </div>
      </ChatLayout>
    </TooltipProvider>
  );
}
