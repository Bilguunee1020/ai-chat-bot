"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ChatInterface from "../../../components/chat-interface";

interface Character {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrompt: string;
  greetingText: string;
}

export default function ChatPage() {
  const params = useParams();
  const router = useRouter();
  const characterId = params.characterId as string;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!characterId) return;

    fetch(`/api/character/${characterId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Character not found");
        }
        return res.json();
      })
      .then((data) => {
        setCharacter(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching character:", error);
        setError("Character not found");
        setLoading(false);
      });
  }, [characterId]);

  const handleBack = () => {
    router.push("/");
  };

  const handleDeleteChat = () => {
    if (
      window.confirm(
        "Are you sure you want to delete this chat? This will clear all messages."
      )
    ) {
      // Delete messages for this character
      fetch(`/api/character/${characterId}/message`, {
        method: "DELETE",
      })
        .then((res) => {
          if (res.ok) {
            alert("Chat messages deleted successfully!");
            // Refresh the page to show empty chat
            window.location.reload();
          } else {
            alert("Failed to delete chat messages");
          }
        })
        .catch((error) => {
          console.error("Error deleting chat:", error);
          alert("Failed to delete chat messages");
        });
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen py-12">
        <div className="loading-spinner-lg"></div>
      </div>
    );
  }

  if (error || !character) {
    return (
      <div className="flex flex-col justify-center items-center min-h-screen py-12 px-4">
        <div className="text-lg text-red-500 mb-4">
          {error || "Character not found"}
        </div>
        <button
          onClick={() => router.push("/")}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-8 px-4">
      <ChatInterface
        character={character}
        onBack={handleBack}
        onDeleteChat={handleDeleteChat}
      />
    </div>
  );
}
