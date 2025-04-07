import { PlaneTakeoff } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="bg-gradient-to-r from-[#B6A6CA] via-[#A09ABC] to-[#D5CFE1] shadow-md">
      <div className="container mx-auto flex items-center justify-center py-4">
        <div className="flex items-center gap-3 text-[#003249]">
          <PlaneTakeoff className="w-8 h-8 animate-bounce" />
          <h1 className="text-3xl font-extrabold tracking-wide drop-shadow">
            Travel Planner
          </h1>
        </div>
      </div>
    </header>
  );
}
