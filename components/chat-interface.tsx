"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ArrowLeft, Trash2 } from "lucide-react";

interface Character {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrompt: string;
  greetingText: string;
}

interface Message {
  id: string;
  content: string;
  role: string;
  createdAt: string;
}

interface ChatInterfaceProps {
  character: Character;
  onBack: () => void;
  onDeleteChat: () => void;
}

export default function ChatInterface({
  character,
  onBack,
  onDeleteChat,
}: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    // Fetch existing messages
    fetch(`/api/character/${character.id}/message`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((error) => console.error("Error fetching messages:", error));
  }, [character.id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || loading) return;

    setLoading(true);
    const userMessage = inputMessage;
    setInputMessage("");

    // Add user message to UI immediately
    const tempUserMessage: Message = {
      id: "temp-user",
      content: userMessage,
      role: "user",
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMessage]);

    try {
      const response = await fetch(`/api/character/${character.id}/message`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: userMessage }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      const data = await response.json();

      // Add AI response to UI
      const aiMessage: Message = {
        id: "temp-ai",
        content: data.message,
        role: "model",
        createdAt: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, aiMessage]);

      // Refresh messages from server to get proper IDs
      fetch(`/api/character/${character.id}/message`)
        .then((res) => res.json())
        .then((data) => setMessages(data))
        .catch((error) => console.error("Error refreshing messages:", error));
    } catch (error) {
      console.error("Error sending message:", error);
      // Remove the temp user message on error
      setMessages((prev) => prev.filter((msg) => msg.id !== "temp-user"));
      alert("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col min-h-[80vh] max-h-[90vh] mx-auto max-w-4xl bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 rounded-xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white p-4 flex items-center justify-between gap-4 shadow-lg header-gradient">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="text-white hover:bg-white/10 transition-all duration-300"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white/30">
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-bold text-lg gradient-text">
                {character.name}
              </h2>
              <p className="text-sm opacity-80 fade-in">
                {character.description}
              </p>
            </div>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onDeleteChat}
          className="text-white hover:bg-red-500/20 transition-all duration-300"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Delete Chat
        </Button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 custom-scrollbar">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 py-8 fade-in-up">
            <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-lg pulse-glow">
              <img
                src={character.image}
                alt={character.name}
                className="w-12 h-12 rounded-full object-cover"
              />
            </div>
            <h3 className="text-xl font-semibold mb-2 gradient-text">
              Welcome to chat with {character.name}!
            </h3>
            <p className="text-gray-600 dark:text-gray-300 max-w-md mx-auto">
              {character.greetingText}
            </p>
          </div>
        )}
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`flex ${
              message.role === "user" ? "justify-end" : "justify-start"
            } slide-in`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                message.role === "user"
                  ? "chat-bubble-user rounded-br-none neon-glow"
                  : "chat-bubble-ai rounded-bl-none"
              }`}
            >
              {message.role === "model" && (
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-primary/20">
                    <img
                      src={character.image}
                      alt={character.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-xs font-semibold text-primary">
                    {character.name}
                  </span>
                </div>
              )}
              <p className="whitespace-pre-wrap">{message.content}</p>
              {message.role === "user" && (
                <div className="flex justify-end mt-1">
                  <span className="text-xs text-primary-foreground/60">
                    You
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start slide-in">
            <div className="chat-bubble-ai rounded-bl-none px-4 py-3 rounded-lg">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-primary/20">
                  <img
                    src={character.image}
                    alt={character.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.2s" }}
                  ></div>
                  <div
                    className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style={{ animationDelay: "0.4s" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white/80 dark:bg-gray-800/80 border-t border-gray-200 dark:border-gray-700 p-4 backdrop-blur-sm glass-effect">
        <div className="flex gap-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            disabled={loading}
            className="flex-1 custom-input"
          />
          <Button
            onClick={sendMessage}
            disabled={loading || !inputMessage.trim()}
            className="btn-primary neon-glow"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="loading-spinner w-4 h-4"></div>
                Sending...
              </div>
            ) : (
              <span className="flex items-center gap-1">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
                Send
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
