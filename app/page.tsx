"use client";

import CharacterSelection from "../components/character-selection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <div className="text-center py-16 px-4 fade-in">
        <div className="mb-8">
          <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-2xl pulse-glow">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
          </div>
        </div>
        <h1 className="text-6xl font-bold text-gray-900 dark:text-white mb-6 gradient-text">
          AI Character Chat
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-12 fade-in-up">
          Choose your favorite anime character and start an immersive
          conversation
        </p>

        {/* Feature Highlights */}
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div
            className="bg-white/60 dark:bg-gray-800/60 p-6 rounded-xl shadow-lg card-hover backdrop-blur-sm glass-effect fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 gradient-text">
              Immersive Conversations
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Engage in deep, meaningful conversations with your favorite
              characters
            </p>
          </div>

          <div
            className="bg-white/60 dark:bg-gray-800/60 p-6 rounded-xl shadow-lg card-hover backdrop-blur-sm glass-effect fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 gradient-text">
              Diverse Characters
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Choose from a wide range of anime characters with unique
              personalities
            </p>
          </div>

          <div
            className="bg-white/60 dark:bg-gray-800/60 p-6 rounded-xl shadow-lg card-hover backdrop-blur-sm glass-effect fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center mb-4 mx-auto">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold mb-2 gradient-text">
              Real-time Responses
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Get instant, intelligent responses powered by advanced AI
            </p>
          </div>
        </div>
      </div>

      {/* Character Selection Section */}
      <div className="container mx-auto px-4 pb-16">
        <div
          className="text-center mb-12 fade-in-up"
          style={{ animationDelay: "0.5s" }}
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4 gradient-text">
            Meet Your Characters
          </h2>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Browse through our collection of AI-powered anime characters and
            start chatting
          </p>
        </div>
        <CharacterSelection />
      </div>
    </div>
  );
}
