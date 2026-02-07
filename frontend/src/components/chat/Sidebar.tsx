"use client";

import React from "react";
import { Plus, Settings, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  className?: string;
  onNewChat?: () => void;
}

// Dummy data for chat history
const CHAT_HISTORY = [
  { id: 1, title: "Quantum Physics trajectory", date: "Today" },
  { id: 2, title: "React Performance Optimization", date: "Yesterday" },
  { id: 3, title: "Socratic Method Explained", date: "Previous 7 Days" },
  { id: 4, title: "Linear Algebra crash course", date: "Previous 7 Days" },
  { id: 5, title: "Understanding Neural Networks", date: "Previous 30 Days" },
];

export function Sidebar({ className, onNewChat }: SidebarProps) {
  return (
    <div className={cn("hidden md:flex flex-col h-full w-[260px] bg-zinc-900/50 border-r border-zinc-800/50 backdrop-blur-xl transition-all duration-300", className)}>
      <div className="p-4">
        <Button
          variant="outline"
          onClick={onNewChat}
          className="w-full justify-start gap-2 bg-zinc-800/50 border-zinc-700/50 hover:bg-zinc-800 hover:text-white transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>New Chat</span>
        </Button>
      </div>

      <ScrollArea className="flex-1 px-2">
        <div className="space-y-4 p-2">
          {["Today", "Yesterday", "Previous 7 Days", "Previous 30 Days"].map((group) => {
            const items = CHAT_HISTORY.filter(item => item.date === group);
            if (items.length === 0) return null;

            return (
              <div key={group} className="space-y-1">
                <h3 className="px-2 text-xs font-medium text-zinc-500 mb-2">{group}</h3>
                {items.map((chat) => (
                  <Button
                    key={chat.id}
                    variant="ghost"
                    className="w-full justify-start text-sm font-normal text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50 h-auto py-2 px-2"
                  >
                    <div className="truncate text-left w-[200px]">
                      {chat.title}
                    </div>
                  </Button>
                ))}
              </div>
            );
          })}
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-zinc-800/50 space-y-1">
        <Button variant="ghost" className="w-full justify-start gap-2 text-zinc-400 hover:text-zinc-100">
          <User className="w-4 h-4" />
          <span>Profile</span>
        </Button>
        <Button variant="ghost" className="w-full justify-start gap-2 text-zinc-400 hover:text-zinc-100">
          <Settings className="w-4 h-4" />
          <span>Settings</span>
        </Button>
      </div>
    </div>
  );
}
