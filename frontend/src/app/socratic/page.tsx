"use client";

import React from "react";
import { ChatLayout } from "@/components/socratic/ChatLayout";
import { MessageBubble } from "@/components/socratic/MessageBubble";
import { CinematicPlayer } from "@/components/socratic/CinematicPlayer";
import { VivaInput } from "@/components/socratic/VivaInput";
import { TypingIndicator } from "@/components/socratic/TypingIndicator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";

export default function SocraticChatPage() {
  const [isTyping, setIsTyping] = React.useState(true);

  // Demo: hide typing indicator after 3 seconds
  React.useEffect(() => {
    const timer = setTimeout(() => setIsTyping(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <TooltipProvider delayDuration={300}>
      <ChatLayout
        chatInput={
          <VivaInput
            onSend={(message) => console.log("Send:", message)}
            placeholder="Ask anything..."
          />
        }
      >
        <div className="space-y-6 w-full max-w-4xl mx-auto pb-28">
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

          <MessageBubble
            role="user"
            content="Help me visualize the trajectory of a projectile with air resistance."
            timestamp="2:34 PM"
          />

          <MessageBubble
            role="ai"
            content="Certainly. When air resistance is considered, the trajectory is no longer a perfect parabola. The drag force opposes the velocity vector, causing the projectile to fall shorter and steeper than in a vacuum."
            timestamp="2:34 PM"
          />

          <CinematicPlayer
            videoUrl="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
            thumbnail="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/images/BigBuckBunny.jpg"
          />

          <MessageBubble
            role="ai"
            content="Notice how the horizontal velocity component decays over time due to drag, creating that asymmetrical arc. Would you like to adjust the drag coefficient?"
            timestamp="2:35 PM"
          />

          <MessageBubble
            role="user"
            content="Yes, double the drag coefficient."
            timestamp="2:35 PM"
          />

          {/* Typing Indicator - shows AI is processing */}
          <AnimatePresence>
            {isTyping && <TypingIndicator />}
          </AnimatePresence>
        </div>

      </ChatLayout>
    </TooltipProvider>
  );
}
