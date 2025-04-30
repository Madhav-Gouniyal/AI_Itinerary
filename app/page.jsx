'use client';
import Form from '@/components/Form';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#121212] text-gray-100 px-4 py-10 sm:py-16">
      
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="text-center">
          <h1 className="text-5xl font-extrabold text-[#BB86FC] drop-shadow-md">🌍 My Travel Planner</h1>
          <p className="mt-4 text-xl text-gray-300">Plan your dream trip with AI-generated itineraries, weather insights, and food picks</p>
        </header>
        
        <Form />
      </div>
    </main>
  );
}
