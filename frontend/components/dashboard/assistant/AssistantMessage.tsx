"use client";

interface AssistantMessageProps {
  role: "user" | "assistant";
  message: string;
}

export default function AssistantMessage({
  role,
  message,
}: AssistantMessageProps) {
  const isUser = role === "user";

  return (
    <div
      className={`flex ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-slate-100 text-slate-800"
        }`}
      >
        <p className="mb-1 text-xs font-semibold uppercase opacity-70">
          {isUser ? "You" : "NetaAI"}
        </p>

        <p className="whitespace-pre-wrap text-sm leading-6">
          {message}
        </p>
      </div>
    </div>
  );
}