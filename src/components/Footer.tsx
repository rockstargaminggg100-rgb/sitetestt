import { PlaySquare } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 mt-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 flex flex-col items-center justify-center gap-6 relative z-10">
        <div className="flex items-center gap-2 opacity-50 grayscale">
          <PlaySquare className="w-5 h-5" />
          <span className="font-bold tracking-tight">ShortsAI Hub</span>
        </div>
        <p className="text-muted-foreground text-sm">
          Made for creators
        </p>
      </div>
    </footer>
  );
}
