import { useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, MessageSquareText, Scissors, Palette, Mic, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TOOLS } from "@/lib/data";

const iconMap: Record<string, any> = {
  MessageSquareText,
  Scissors,
  Palette,
  Mic,
  Video
};

export default function Tools() {
  useEffect(() => {
    document.title = "AI Tools | ShortsAI Hub";
  }, []);

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">The Creator Stack</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          The ultimate collection of AI tools to automate your YouTube Shorts production.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TOOLS.map((tool, index) => {
          const Icon = iconMap[tool.icon] || ExternalLink;
          
          return (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card border border-white/10 rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_30px_-10px_rgba(200,50,255,0.15)] flex flex-col group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-primary/20 group-hover:border-primary/30">
                  <Icon className="w-6 h-6 text-white group-hover:text-primary transition-colors" />
                </div>
                <h2 className="text-xl font-bold text-white">{tool.name}</h2>
              </div>
              
              <p className="text-muted-foreground mb-8 flex-grow">
                {tool.description}
              </p>
              
              <a href={tool.url} target="_blank" rel="noopener noreferrer" className="mt-auto">
                <Button variant="outline" className="w-full bg-white/5 border-white/10 hover:bg-white/10 hover:text-white justify-between">
                  Visit {tool.name}
                  <ExternalLink className="w-4 h-4 ml-2 opacity-50" />
                </Button>
              </a>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
