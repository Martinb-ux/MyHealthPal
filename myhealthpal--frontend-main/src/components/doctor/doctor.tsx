"use client";

import { useEffect, useState, useRef } from "react";
import CameraFeed from "@/components/CameraFeed";

interface Message {
  id: number;
  session: { id: number };
  sender: string; // "user" or "ChatGPT"
  content: string;
  timestamp: string;
}

interface MessageResponseDto {
  userMessage: Message;
  gptResponse: Message;
}

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

export default function DoctorChat({ sessionId }: { sessionId: number }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await fetch(`${BASE_URL}/api/messages/session/${sessionId}`);
        if (!response.ok) throw new Error("Failed to fetch messages");
        const data: Message[] = await response.json();
        setMessages(data);
      } catch {
        setError("Failed to load messages. Please refresh the page.");
      }
    };

    fetchMessages();
  }, [sessionId]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = {
      sender: "user",
      content: input.trim(),
      session: { id: sessionId },
    };

    setMessages((prev) => [
      ...prev,
      { ...userMessage, id: Date.now(), timestamp: new Date().toISOString() },
    ]);
    setInput("");

    try {
      const response = await fetch(`${BASE_URL}/api/messages/${sessionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userMessage),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data: MessageResponseDto = await response.json();
      setMessages((prev) => [
        ...prev,
        { ...data.gptResponse, sender: "ChatGPT" },
      ]);
    } catch {
      setError("Failed to send message. Please try again.");
    }
  };

  const handleVisionResult = async (visionResult: string) => {
    if (!sessionId) return;

    try {
      const response = await fetch(`${BASE_URL}/api/messages/${sessionId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: `The medicine I want help understanding is: ${visionResult}`,
          sender: "user",
          session: { id: sessionId },
        }),
      });

      if (response.ok) {
        const refreshed = await fetch(`${BASE_URL}/api/messages/session/${sessionId}`).then(res => res.json());
        setMessages(refreshed);
      } else {
        setError("Failed to send vision result.");
      }
    } catch {
      setError("Error sending vision result.");
    } finally {
      setShowCamera(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex flex-col w-full m-auto max-w-3xl justify-end pb-8 h-full relative">
      <div className="h-full overflow-y-scroll max-h-[380px] p-4 border rounded-lg bg-transparent border-none ">
        {messages.length <= 2 ? (
          <p className="text-center flex items-center justify-center h-full text-sm text-gray-400">
            Describe your symptoms and I&apos;ll help you.
          </p>
        ) : (
          <div className="space-y-4">
            {messages.slice(2).map((message) => ( 
              <div
                key={message.id}
                className={`chat ${
                  message.sender === "user" ? "chat-end" : "chat-start"
                }`}
              >
                <div
                  className={`chat-bubble ${
                    message.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {message.content}
                </div>
                <span className="text-xs text-myblue">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 rounded-full border-2 border-myblue px-4 py-2">
        <input
          type="text"
          placeholder="Describe your symptoms..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          className="input flex-1 bg-transparent border-none focus:bg-transparent focus:outline-none text-sm"
        />
        <button
          onClick={() => setShowCamera(true)}
          className="btn btn-circle btn-ghost text-myblue hover:bg-blue-50"
          title="Scan medication"
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="currentColor"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Z"/></svg>
        </button>
        <button
          onClick={handleSendMessage}
          className="btn btn-circle bg-myblue hover:bg-blue-700 text-white border-none"
          disabled={!input.trim()}
        >
          <svg xmlns="http://www.w3.org/2000/svg" height="22px" viewBox="0 -960 960 960" width="22px" fill="#e8eaed"><path d="M440-160v-487L216-423l-56-57 320-320 320 320-56 57-224-224v487h-80Z"/></svg>
        </button>
      </div>

      {showCamera && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="relative bg-white p-4 rounded-lg">
            <button
              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 focus:outline-none"
              onClick={() => setShowCamera(false)}
              aria-label="Close camera"
            >
              <svg xmlns="http://www.w3.org/2000/svg" height="16px" viewBox="0 -960 960 960" width="16px" fill="white"><path d="m256-200-56-56 224-224-224-224 56-56 224 224 224-224 56 56-224 224 224 224-56 56-224-224-224 224Z"/></svg>
            </button>
            <CameraFeed onVisionResult={handleVisionResult} />
          </div>
        </div>
      )}

      {error && <p className="text-red-500 text-center mt-4">{error}</p>}
    </div>
  );
}
