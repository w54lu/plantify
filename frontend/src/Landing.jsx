import React from "react";

export default function Landing({ onEnter }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-green-50 text-gray-800 p-4">
      {/* Logo / App Name */}
      <h1 className="text-5xl font-bold mb-4 text-green-800">🌿 Plant Tracker</h1>
      
      {/* Description */}
      <p className="text-lg mb-6 text-center max-w-xl">
        Keep your plants healthy and never miss a watering schedule. Track each plant's growth, health, and reminders all in one place.
      </p>
      
      {/* Enter App Button */}
      <button
        onClick={onEnter}
        className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition"
      >
        Enter App
      </button>
      
      {/* Footer / tagline */}
      <p className="text-sm text-gray-500 mt-6">Your personal garden assistant</p>
    </div>
  );
}
