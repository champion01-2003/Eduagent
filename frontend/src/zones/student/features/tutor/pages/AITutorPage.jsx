
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  Code2,
  Copy,
  GraduationCap,
  Lightbulb,
  Menu,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Sparkles,
  StopCircle,
  Trash2,
  UserRound,
  WandSparkles,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { apiRequest } from "../../../../../shared/api";
import { useAuth } from "../../../../../shared/hooks/useAuth";

const suggestions = [
  {
    icon: Code2,
    title: "Explain a coding concept",
    prompt: "Explain object-oriented programming in Java with simple examples.",
    color: "#8B96F7",
  },
  {
    icon: BookOpen,
    title: "Help me understand",
    prompt: "Explain recursion step by step and show a simple example.",
    color: "#35B8A0",
  },
  {
    icon: GraduationCap,
    title: "Prepare for interviews",
    prompt: "Give me a beginner-friendly Java interview question with its explanation.",
    color: "#D4A65C",
  },
  {
    icon: Lightbulb,
    title: "Create a study plan",
    prompt: "Create a practical 7-day study plan for learning data structures.",
    color: "#B18AE8",
  },
];

const starterMessages = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hi! I'm your EduAgent AI Tutor. I can help you understand concepts, practise problems, debug code, and plan your learning. What would you like to work on today?",
  },
];

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function MessageContent({ content }) {
  const blocks = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 text-sm leading-7">
      {blocks.map((block, index) => {
        if (block.startsWith("```") && block.endsWith("```")) {
          const lines = block.split("\n");
          const language = lines[0].replace("```", "").trim();
          const code = lines.slice(1, -1).join("\n");

          return (
            <div
              key={index}
              className="overflow-hidden rounded-xl border"
              style={{
                backgroundColor: "var(--surface-soft)",
                borderColor: "var(--border)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-2 text-xs"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--muted)",
                }}
              >
                <span>{language || "Code"}</span>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard?.writeText) {
                      navigator.clipboard.writeText(code).catch(() => { });
                    }
                  }}
                  className="inline-flex items-center gap-1.5 hover:opacity-70"
                >
                  <Copy size={13} />
                  Copy code
                </button>
              </div>
              <pre className="overflow-x-auto p-4 text-xs leading-6">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        return (
          <div key={index} className="whitespace-pre-wrap break-words">
            {block.split("\n").map((line, lineIndex) => {
              if (line.startsWith("## ")) {
                return (
                  <h3
                    key={lineIndex}
                    className="mb-2 mt-1 text-base font-bold"
                  >
                    {line.slice(3)}
                  </h3>
                );
              }

              if (line.startsWith("### ")) {
                return (
                  <h4
                    key={lineIndex}
                    className="mb-1 mt-2 font-bold"
                  >
                    {line.slice(4)}
                  </h4>
                );
              }

              if (line.startsWith("> ")) {
                return (
                  <blockquote
                    key={lineIndex}
                    className="border-l-2 pl-3 italic"
                    style={{
                      borderColor: "var(--brass)",
                      color: "var(--muted)",
                    }}
                  >
                    {line.slice(2)}
                  </blockquote>
                );
              }

              if (/^\d+\.\s/.test(line)) {
                return (
                  <p key={lineIndex} className="pl-2">
                    {line}
                  </p>
                );
              }

              if (line.startsWith("- ")) {
                return (
                  <p key={lineIndex} className="pl-2">
                    <span style={{ color: "var(--brass)" }}>• </span>
                    {line.slice(2)}
                  </p>
                );
              }

              if (!line.trim()) return <div key={lineIndex} className="h-1" />;

              return <p key={lineIndex}>{line}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function AITutorPage() {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [messages, setMessages] = useState(starterMessages);
  const [conversationId, setConversationId] = useState(createId);
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [searchHistory, setSearchHistory] = useState("");
  const [copiedMessage, setCopiedMessage] = useState(null);
  const [showMenu, setShowMenu] = useState(false);

  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const hasUserMessages = messages.some((message) => message.role === "user");

  const handleSend = async (text = input) => {
    const question = text.trim();

    if (!question || isThinking) return;

    const userMessage = {
      id: createId(),
      role: "user",
      content: question,
    };

    const currentHistory = [...messages, userMessage];
    setMessages(currentHistory);
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setIsThinking(true);
    setShowMenu(false);

    try {
      if (!token) {
        throw new Error("Your session has expired. Please sign in again.");
      }

      const response = await apiRequest("/ai/chat", {
        method: "POST",
        body: { message: question, conversationId },
        token,
      });
      if (typeof response?.answer !== "string" || !response.answer.trim()) {
        throw new Error("The AI service returned an empty answer.");
      }
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: "assistant",
          content: response.answer,
        },
      ]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: "assistant",
          content: `I couldn't get a response from the AI service. ${error.message}`,
        },
      ]);
    } finally {
      setIsThinking(false);
    }
  };

  const startNewChat = () => {
    if (hasUserMessages) {
      const firstUserMessage = messages.find(
        (message) => message.role === "user"
      );

      setConversations((current) => [
        {
          id: createId(),
          conversationId,
          title: firstUserMessage?.content.slice(0, 52) || "Previous chat",
          messages,
        },
        ...current,
      ]);
    }

    setMessages(starterMessages);
    setConversationId(createId());
    setInput("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setIsThinking(false);
    setShowHistory(false);
  };

  const openConversation = (conversation) => {
    setMessages(conversation.messages);
    setConversationId(conversation.conversationId || createId());
    setShowHistory(false);
    setInput("");
  };

  const handleCopyMessage = async (message) => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopiedMessage(message.id);
      window.setTimeout(() => setCopiedMessage(null), 1500);
    } catch {
      setCopiedMessage(null);
    }
  };

  const filteredConversations = conversations.filter((conversation) =>
    conversation.title.toLowerCase().includes(searchHistory.toLowerCase())
  );

  return (
    <div
      className="flex h-full min-h-0 flex-1 flex-col gap-4 overflow-hidden xl:flex-row"
      style={{ color: "var(--text)" }}
    >
      {/* Conversation history */}
      {showHistory && (
        <div
          className="fixed inset-0 z-40 bg-black/40 xl:hidden"
          onClick={() => setShowHistory(false)}
        />
      )}

      <aside
        className={`${showHistory ? "translate-x-0" : "-translate-x-full"
          } fixed inset-y-0 left-0 z-50 flex w-[290px] flex-col border-r p-4 transition-transform duration-200 xl:static xl:z-auto xl:w-[260px] xl:translate-x-0 xl:rounded-2xl xl:border xl:p-4 xl:h-full xl:min-h-0 overflow-hidden shadow-sm`}
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        <div className="shrink-0 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--surface-soft)",
                color: "var(--brass)",
              }}
            >
              <MessageCircle size={18} />
            </div>
            <h2 className="font-bold">Conversations</h2>
          </div>
          <button
            type="button"
            onClick={() => setShowHistory(false)}
            className="rounded-lg p-2 xl:hidden"
            aria-label="Close conversation history"
          >
            <X size={18} />
          </button>
        </div>

        <button
          type="button"
          onClick={startNewChat}
          className="shrink-0 mt-4 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
          style={{ backgroundColor: "var(--brass)", color: "#20243A" }}
        >
          <Plus size={17} />
          New conversation
        </button>

        <div
          className="shrink-0 mt-3 flex items-center gap-2 rounded-xl border px-3 py-2"
          style={{
            backgroundColor: "var(--surface-soft)",
            borderColor: "var(--border)",
          }}
        >
          <Search size={15} style={{ color: "var(--muted)" }} />
          <input
            value={searchHistory}
            onChange={(event) => setSearchHistory(event.target.value)}
            placeholder="Search history..."
            className="w-full bg-transparent text-sm outline-none"
            style={{ color: "var(--text)" }}
          />
        </div>

        <p
          className="shrink-0 mb-2 mt-4 text-xs font-semibold uppercase tracking-wider"
          style={{ color: "var(--muted)" }}
        >
          Recent conversations
        </p>

        <div className="flex-1 min-h-0 space-y-1 overflow-y-auto pr-1">
          {filteredConversations.length ? (
            filteredConversations.map((conversation) => (
              <button
                type="button"
                key={conversation.id}
                onClick={() => openConversation(conversation)}
                className="flex w-full items-start gap-3 rounded-xl p-2.5 text-left transition hover:opacity-80"
                style={{ backgroundColor: "var(--surface-soft)" }}
              >
                <MessageCircle
                  size={16}
                  className="mt-0.5 shrink-0"
                  style={{ color: "var(--muted)" }}
                />
                <span className="truncate text-sm leading-5">{conversation.title}</span>
              </button>
            ))
          ) : (
            <div className="px-2 py-6 text-center">
              <MessageCircle
                size={22}
                className="mx-auto"
                style={{ color: "var(--muted)" }}
              />
              <p className="mt-2 text-xs" style={{ color: "var(--muted)" }}>
                {searchHistory
                  ? "No matching conversations."
                  : "Your saved conversations will appear here."}
              </p>
            </div>
          )}
        </div>

        <div
          className="shrink-0 mt-3 rounded-xl border p-2.5"
          style={{
            backgroundColor: "var(--surface-soft)",
            borderColor: "var(--border)",
          }}
        >
          <div className="flex items-center gap-2">
            <Sparkles size={15} style={{ color: "var(--brass)" }} />
            <span className="text-xs font-semibold">EduAgent AI Tutor</span>
          </div>
          <p
            className="mt-1 text-[11px] leading-4"
            style={{ color: "var(--muted)" }}
          >
            AI tutor connected through the backend
          </p>
        </div>
      </aside>

      {/* Main chat */}
      <section
        className="flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden rounded-2xl border shadow-sm"
        style={{
          backgroundColor: "var(--surface)",
          borderColor: "var(--border)",
        }}
      >
        {/* Chat header - FIXED at top */}
        <header
          className="shrink-0 flex items-center justify-between gap-3 border-b px-4 py-3.5 sm:px-6"
          style={{ borderColor: "var(--border)" }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setShowHistory(true)}
              className="rounded-lg p-2 xl:hidden"
              aria-label="Open conversation history"
            >
              <Menu size={19} />
            </button>

            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: "var(--surface-soft)",
                color: "var(--brass)",
              }}
            >
              <Bot size={22} />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-base font-bold sm:text-lg">
                AI Learning Tutor
              </h1>
              <div className="mt-0.5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs" style={{ color: "var(--muted)" }}>
                  AI service connected
                </span>
              </div>
            </div>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowMenu((current) => !current)}
              className="rounded-xl p-2 transition hover:opacity-70"
              aria-label="Chat options"
            >
              <MoreHorizontal size={21} />
            </button>

            {showMenu && (
              <div
                className="absolute right-0 top-11 z-20 w-48 rounded-xl border p-1.5 shadow-lg"
                style={{
                  backgroundColor: "var(--surface)",
                  borderColor: "var(--border)",
                }}
              >
                <button
                  type="button"
                  onClick={startNewChat}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm hover:opacity-70"
                >
                  <Plus size={15} />
                  New conversation
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMessages(starterMessages);
                    setConversationId(createId());
                    setShowMenu(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-red-400 hover:opacity-70"
                >
                  <Trash2 size={15} />
                  Clear current chat
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Messages body - THE ONLY SCROLLABLE AREA (BLUE BOX) */}
        <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 sm:px-6">
          {!hasUserMessages && (
            <div className="mx-auto max-w-3xl py-2 sm:py-3">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--brass)",
                  }}
                >
                  <WandSparkles size={24} />
                </div>

                <h2 className="mt-3 text-xl font-bold sm:text-2xl">
                  What shall we learn today?
                </h2>
                <p
                  className="mx-auto mt-1.5 max-w-lg text-xs sm:text-sm leading-5 sm:leading-6"
                  style={{ color: "var(--muted)" }}
                >
                  Ask a question, explore a difficult concept, or practise a
                  skill with your personal learning assistant.
                </p>
              </motion.div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {suggestions.map((suggestion, index) => {
                  const Icon = suggestion.icon;

                  return (
                    <motion.button
                      key={suggestion.title}
                      type="button"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.07 }}
                      onClick={() => handleSend(suggestion.prompt)}
                      className="rounded-2xl border p-3.5 text-left transition hover:-translate-y-0.5 hover:shadow-md sm:p-4"
                      style={{
                        backgroundColor: "var(--surface)",
                        borderColor: "var(--border)",
                      }}
                    >
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-xl"
                        style={{
                          color: suggestion.color,
                          backgroundColor: `${suggestion.color}18`,
                        }}
                      >
                        <Icon size={17} />
                      </div>
                      <h3 className="mt-2.5 text-sm font-bold">
                        {suggestion.title}
                      </h3>
                      <p
                        className="mt-1 text-xs leading-5"
                        style={{ color: "var(--muted)" }}
                      >
                        {suggestion.prompt}
                      </p>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((message) => {
              const isUser = message.role === "user";

              return (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"
                    }`}
                >
                  {!isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--surface-soft)",
                        color: "var(--brass)",
                      }}
                    >
                      <Bot size={19} />
                    </div>
                  )}

                  <div
                    className={`min-w-0 max-w-[88%] sm:max-w-[82%] ${isUser
                      ? "rounded-2xl rounded-tr-sm px-4 py-3"
                      : "py-1"
                      }`}
                    style={
                      isUser
                        ? {
                          backgroundColor: "var(--surface-soft)",
                          color: "var(--text)",
                        }
                        : { color: "var(--text)" }
                    }
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words text-sm leading-6">
                        {message.content}
                      </p>
                    ) : (
                      <>
                        <MessageContent content={message.content} />
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(message)}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs transition hover:opacity-70"
                          style={{ color: "var(--muted)" }}
                        >
                          {copiedMessage === message.id ? (
                            <>
                              <Check size={13} />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy size={13} />
                              Copy response
                            </>
                          )}
                        </button>
                      </>
                    )}
                  </div>

                  {isUser && (
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: "var(--brass)",
                        color: "#20243A",
                      }}
                    >
                      <UserRound size={18} />
                    </div>
                  )}
                </motion.div>
              );
            })}

            {isThinking && (
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-xl"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--brass)",
                  }}
                >
                  <Bot size={19} />
                </div>
                <div
                  className="flex items-center gap-2 rounded-xl px-4 py-3 text-sm"
                  style={{
                    backgroundColor: "var(--surface-soft)",
                    color: "var(--muted)",
                  }}
                >
                  <span className="animate-pulse">Waiting for the AI response</span>
                  <span className="flex gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:120ms]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:240ms]" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Composer / Input Area - PINNED/FIXED at bottom, COMPACT inline bar (reduced height) */}
        <footer
          className="shrink-0 border-t px-3 py-2 sm:px-4 sm:py-2.5"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <form
            onSubmit={(event) => {
              event.preventDefault();
              handleSend();
            }}
            className="mx-auto max-w-3xl"
          >
            <div
              className="flex items-center gap-2 rounded-2xl border px-3 py-1.5 sm:px-4 sm:py-2 transition focus-within:ring-2 shadow-sm"
              style={{
                backgroundColor: "var(--surface-soft)",
                borderColor: "var(--border)",
                "--tw-ring-color": "var(--brass)",
              }}
            >
              <textarea
                ref={textareaRef}
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  const el = event.target;
                  el.style.height = "auto";
                  el.style.height = `${Math.min(el.scrollHeight, 110)}px`;
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask your tutor anything..."
                rows={1}
                maxLength={4000}
                className="max-h-28 flex-1 resize-none overflow-y-auto bg-transparent py-1 text-sm leading-6 outline-none placeholder:opacity-60"
                style={{ color: "var(--text)" }}
                aria-label="Message your AI tutor"
              />

              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                aria-label="Send message"
                title="Send message (Enter)"
                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                style={{
                  backgroundColor: "var(--brass)",
                  color: "#20243A",
                }}
              >
                <Send size={15} />
              </button>
            </div>

            <p
              className="mt-1.5 text-center text-[11px]"
              style={{ color: "var(--muted)" }}
            >
              Answers are generated by the connected AI service. Verify
              important information independently.
            </p>
          </form>
        </footer>
      </section>
    </div>
  );
}
