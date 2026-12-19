"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

type Message = { from: "them" | "me"; text: string };
type Conversation = {
  id: string;
  label: string;
  messages: Message[];
};

const conversations: Conversation[] = [
  {
    id: "buy",
    label: "Buying a phone",
    messages: [
      { from: "me", text: "Hello, is the iPhone 14 Pro still available?" },
      { from: "them", text: "Yes it is. UK used, ₦850,000." },
      { from: "me", text: "Can you send more photos?" },
      { from: "them", text: "Sure, sending them over now." },
    ],
  },
  {
    id: "repair",
    label: "Repair request",
    messages: [
      { from: "me", text: "My Samsung S21 screen is cracked. Can you fix it?" },
      { from: "them", text: "We can. Bring it in or we can arrange pickup." },
      { from: "me", text: "How long will it take?" },
      { from: "them", text: "Most screens are finished the same day." },
    ],
  },
  {
    id: "swap",
    label: "Swap request",
    messages: [
      { from: "me", text: "I want to swap my iPhone 11 for a 13 Pro." },
      { from: "them", text: "Send the condition and we will check the value." },
      { from: "me", text: "Battery 85%, no cracks." },
      { from: "them", text: "Great. We will confirm after inspection." },
    ],
  },
  {
    id: "source",
    label: "Sourcing a gadget",
    messages: [
      { from: "me", text: "Can you find a MacBook Air M2?" },
      { from: "them", text: "What storage and budget do you have?" },
      { from: "me", text: "16GB, 512GB, around ₦1.2m." },
      { from: "them", text: "We will check and get back to you." },
    ],
  },
];

const FIRST_DELAY = 900;
const MESSAGE_GAP = 1400;
const READ_PAUSE = 3200;

function ChatScreen({ conversation, reduce }: { conversation: Conversation; reduce: boolean | null }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const messages = conversation.messages;

  useEffect(() => {
    if (reduce) return;
    const timers = messages.map((_, i) =>
      window.setTimeout(() => setVisibleCount(i + 1), FIRST_DELAY + i * MESSAGE_GAP),
    );
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [messages, reduce]);

  const shown = reduce ? messages.length : visibleCount;

  return (
    <div className="flex h-full flex-col bg-[#ece5dd]">
      <div className="flex items-center gap-2.5 bg-[#075e54] px-3 py-2.5 text-white">
        <span className="text-xl leading-none" aria-hidden="true">‹</span>
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#cfd8d3] text-sm font-bold text-[#075e54]">
          A
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[14px] font-semibold leading-tight">Anonymous</span>
          <span className="block text-xs text-white/75">online</span>
        </span>
        <span className="text-base" aria-hidden="true">⌕</span>
      </div>

      <div className="flex-1 space-y-2 overflow-hidden px-3 py-3">
        {messages.map((message, i) =>
          i < shown ? (
            <motion.div
              key={`${conversation.id}-${i}`}
              initial={reduce ? false : { opacity: 0, y: -18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`flex ${message.from === "me" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[84%] rounded-lg px-3 py-2 text-[12px] font-medium leading-[1.5] shadow-sm sm:text-[13px] ${
                  message.from === "me"
                    ? "rounded-tr-none bg-[#dcf8c6] text-[#16241c]"
                    : "rounded-tl-none bg-white text-[#16241c]"
                }`}
              >
                {message.text}
                <span className="ml-2 inline-block text-xs font-normal text-[#5f6b66]" aria-hidden="true">9:41</span>
              </div>
            </motion.div>
          ) : null,
        )}
      </div>

      <div className="flex items-center gap-2 bg-white px-3 py-2 text-[#8696a0]">
        <span className="text-lg leading-none" aria-hidden="true">＋</span>
        <span className="flex-1 rounded-full bg-[#f0f2f5] px-3 py-1.5 text-xs">Message</span>
        <span className="text-base leading-none" aria-hidden="true">🎙</span>
      </div>
    </div>
  );
}

export function WhatsAppChatPhone({ compact = false }: { compact?: boolean }) {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const conversation = compact ? conversations[0] : conversations[index];
  const messageCount = conversation.messages.length;

  useEffect(() => {
    if (reduce || compact) return;
    const timer = window.setTimeout(
      () => setIndex((current) => (current + 1) % conversations.length),
      FIRST_DELAY + messageCount * MESSAGE_GAP + READ_PAUSE,
    );
    return () => window.clearTimeout(timer);
  }, [index, messageCount, reduce, compact]);

  return (
    <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[4rem] bg-copper/25 blur-3xl" />
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className={`relative rounded-[2.4rem] border-[7px] border-[#101a1b] bg-[#101a1b] shadow-[0_30px_70px_rgba(6,25,25,0.45)] ${
          compact ? "w-[168px]" : "w-[276px] sm:w-[300px] lg:w-[320px]"
        }`}
      >
        <div className="absolute left-1/2 top-2 z-10 h-[18px] w-[80px] -translate-x-1/2 rounded-full bg-[#101a1b]" aria-hidden="true" />
        <div className={`relative overflow-hidden rounded-[1.9rem] ${compact ? "h-[330px]" : "h-[520px] sm:h-[560px]"}`}>
          <div className="flex items-center justify-between bg-[#075e54] px-4 pb-1 pt-2 text-xs font-semibold text-white" aria-hidden="true">
            <span>9:41</span>
            <span className="flex gap-1">
              <span>▮▮▮</span>
              <span>⌁</span>
              <span>▣</span>
            </span>
          </div>
          <div className="h-[calc(100%-22px)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={conversation.id}
                initial={reduce ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <ChatScreen conversation={conversation} reduce={reduce} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-white/40" aria-hidden="true" />
      </motion.div>

      {!compact ? (
      <div className="mt-5 flex items-center gap-1.5" aria-hidden="true">
        {conversations.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show ${item.label} conversation`}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6 bg-copper" : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
      ) : null}
    </div>
  );
}
