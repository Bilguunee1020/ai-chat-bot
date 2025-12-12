"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "./ui/button";

interface Character {
  id: string;
  name: string;
  description: string;
  image: string;
  basePrompt: string;
  greetingText: string;
}

export default function CharacterSelection() {
  const router = useRouter();
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/character")
      .then((res) => res.json())
      .then((data) => {
        console.log("Characters fetched:", data);
        setCharacters(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching characters:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        Loading characters...
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">
          No characters found. Create some characters first.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {characters.map((character, index) => (
        <div
          key={character.id}
          className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover fade-in-up"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="h-64 relative overflow-hidden group">
            <Image
              src={character.image}
              alt={character.name}
              fill
              className="object-scale-down group-hover:scale-105 transition-transform duration-500 ease-in-out"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent"></div>
            <div className="absolute top-4 right-4 bg-primary/20 backdrop-blur-sm rounded-full p-2 text-xs font-semibold text-primary-foreground">
              Anime
            </div>
          </div>
          <div className="p-6 relative">
            <div className="absolute -top-8 left-6 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
              {character.name.charAt(0)}
            </div>
            <div className="mt-4">
              <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white gradient-text">
                {character.name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm mb-6 line-clamp-3">
                {character.description}
              </p>
              <Button
                onClick={() => router.push(`/chat/${character.id}`)}
                className="w-full btn-primary neon-glow"
              >
                <span className="flex items-center justify-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 5a2 2 0 012-2h7a2 2 0 012 2v4a2 2 0 01-2 2H9l-3 3v-3H4a2 2 0 01-2-2V5z" />
                    <path d="M15 7v2a4 4 0 01-4 4H9.828l-1.766 1.767c.28.149.599.233.938.233h2l3 3v-3h2a2 2 0 002-2V9a2 2 0 00-2-2h-1z" />
                  </svg>
                  Chat with {character.name}
                </span>
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
