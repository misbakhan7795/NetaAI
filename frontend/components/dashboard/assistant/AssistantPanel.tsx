"use client";

import { useState } from "react";

import AssistantInput from "./AssistantInput";
import AssistantMessage from "./AssistantMessage";
import AssistantLoading from "./AssistantLoading";

interface Message {
  role: "user" | "assistant";
  message: string;
}

export default function AssistantPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      message:
        "Hello! I'm NetaAI. Ask me about citizen complaints, priorities, departments, or locations.",
    },
  ]);

  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSend() {
    if (!prompt.trim() || loading) return;

    const userMessage: Message = {
      role: "user",
      message: prompt,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentPrompt = prompt;
    setPrompt("");
    setLoading(true);

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: currentPrompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Assistant failed."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          message: data.response,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          message:
            "Sorry, something went wrong while generating the response.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-900">
          AI Command Center
        </h2>

        <p className="mt-1 text-sm text-slate-500">
          Ask questions about complaints using natural language.
        </p>
      </div>

      <div className="mb-5 h-[420px] space-y-4 overflow-y-auto rounded-2xl border border-slate-200 bg-slate-50 p-4">
        {messages.map((message, index) => (
          <AssistantMessage
            key={index}
            role={message.role}
            message={message.message}
          />
        ))}

        {loading && <AssistantLoading />}
      </div>

      <AssistantInput
        value={prompt}
        onChange={setPrompt}
        onSend={handleSend}
        loading={loading}
      />
    </section>
  );
}