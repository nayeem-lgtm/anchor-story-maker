"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useEffect, useRef, useState } from "react";
import { ChatCircleDots, X, ArrowClockwise } from "@phosphor-icons/react/dist/ssr";

import rayelpAvatar from "@/assets/rayelp-avatar.png";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputFooter,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";

const SUGGESTIONS = [
  "What is pay per call?",
  "Which verticals do you cover?",
  "I want to buy leads",
  "How do I become an affiliate?",
];

export function RayelpChat() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const { messages, sendMessage, status, error, setMessages } = useChat({
    id: "rayelp",
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open && !busy) textareaRef.current?.focus();
  }, [open, busy, messages.length]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setInput("");
    void sendMessage({ text: value });
  };

  return (
    <>
      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close Rayelp chat" : "Chat with Rayelp"}
        aria-expanded={open}
        className="fixed bottom-6 left-6 z-[60] flex h-14 w-14 items-center justify-center rounded-full border border-[var(--color-keppel-400)]/40 bg-[var(--color-baltic-sea-900)]/90 backdrop-blur-md shadow-lg shadow-black/40 transition-transform duration-300 hover:scale-105"
      >
        {open ? (
          <X weight="bold" className="h-6 w-6 text-[var(--color-baltic-sea-100)]" />
        ) : (
          <>
            <span className="absolute inset-0 rounded-full bg-[var(--color-keppel-400)]/20 animate-ping" />
            <img
              src={rayelpAvatar}
              alt="Rayelp"
              loading="lazy"
              width={816}
              height={816}
              className="relative h-8 w-8 object-contain"
            />
          </>
        )}
      </button>

      {/* Panel */}
      <div
        className={`
          fixed bottom-24 left-4 sm:left-6 z-[60] w-[calc(100vw-2rem)] sm:w-[26rem]
          origin-bottom-left transition-all duration-300 ease-out
          ${open ? "opacity-100 translate-y-0 scale-100 pointer-events-auto" : "pointer-events-none translate-y-3 scale-95 opacity-0"}
        `}
        role="dialog"
        aria-label="Rayelp assistant"
      >
        <div className="flex h-[32rem] max-h-[75vh] flex-col overflow-hidden rounded-3xl border border-[var(--color-baltic-sea-800)] bg-[var(--color-baltic-sea-900)]/95 backdrop-blur-xl shadow-2xl shadow-black/50">
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-[var(--color-baltic-sea-800)] px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--color-keppel-400)]/10">
              <img
                src={rayelpAvatar}
                alt=""
                loading="lazy"
                width={816}
                height={816}
                className="h-5 w-5 object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-[var(--color-baltic-sea-50)]">Rayelp</p>
              <p className="flex items-center gap-1.5 text-xs text-[var(--color-baltic-sea-400)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-keppel-400)]" />
                RAY Advertising assistant
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => setMessages([])}
                aria-label="Start a new conversation"
                className="rounded-full p-2 text-[var(--color-baltic-sea-400)] transition-colors hover:bg-[var(--color-baltic-sea-800)] hover:text-[var(--color-baltic-sea-100)]"
              >
                <ArrowClockwise weight="bold" className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Transcript */}
          <Conversation className="flex-1">
            <ConversationContent className="gap-4 px-4 py-4">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-[var(--color-baltic-sea-300)]">
                    Hi, I&apos;m <span className="text-[var(--color-keppel-400)]">Rayelp</span>. Ask
                    me about pay per call, lead generation, our verticals, or how to partner with
                    RAY Advertising.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-full border border-[var(--color-baltic-sea-800)] px-3 py-1.5 text-xs text-[var(--color-baltic-sea-300)] transition-colors hover:border-[var(--color-keppel-400)]/50 hover:text-[var(--color-baltic-sea-50)]"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((message) => {
                  const text = message.parts
                    .map((part) => (part.type === "text" ? part.text : ""))
                    .join("");

                  return (
                    <Message from={message.role} key={message.id}>
                      <MessageContent
                        className={
                          message.role === "user"
                            ? "bg-[var(--color-keppel-400)] text-[var(--color-keppel-950)]"
                            : "bg-transparent p-0 text-[var(--color-baltic-sea-200)]"
                        }
                      >
                        {message.role === "assistant" ? (
                          <MessageResponse className="text-sm">{text}</MessageResponse>
                        ) : (
                          <span className="text-sm">{text}</span>
                        )}
                      </MessageContent>
                    </Message>
                  );
                })
              )}

              {status === "submitted" && (
                <Shimmer className="text-sm">Rayelp is thinking...</Shimmer>
              )}

              {error && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  Rayelp couldn&apos;t answer that just now. Please try again in a moment.
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          {/* Composer */}
          <div className="border-t border-[var(--color-baltic-sea-800)] p-3">
            <PromptInput
              onSubmit={(message, event) => {
                event.preventDefault();
                send(message.text || input);
              }}
            >
              <PromptInputTextarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Rayelp anything..."
              />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} disabled={!input.trim() && !busy} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      </div>
    </>
  );
}
