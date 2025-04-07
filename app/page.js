'use client';
import Form from '@/components/Form';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-[#D5CFE1] via-[#B6A6CA] to-[#A09ABC] text-gray-900 px-4 py-10 sm:py-16">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold text-[#2C3E50] drop-shadow-md">🌍 My Travel Planner</h1>
          <p className="mt-4 text-xl text-gray-700">Plan your dream trip with AI-generated itineraries, weather insights, and food picks</p>
        </header>
        <Form />
        
      </div>
    </main>
  );
}
