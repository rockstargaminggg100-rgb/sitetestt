import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, Globe, MessageSquare, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WORKFLOWS, TOOLS } from "@/lib/data";

const iconMap: Record<string, any> = {
  MessageSquare,
  Globe,
  Zap,
};

const TOOL_URL_BY_NAME: Record<string, string> = TOOLS.reduce(
  (acc, t) => ({ ...acc, [t.name]: t.url }),
  {} as Record<string, string>
);

export default function Workflows() {
  useEffect(() => {
    document.title = "Workflows | ShortsAI Hub";
  }, []);

  return (
    <div className="container mx-auto px-4 py-24 max-w-5xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16 text-center"
      >
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">Proven AI Workflows</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Step-by-step guides to generating viral YouTube Shorts automatically. Pick a workflow and start creating.
        </p>
      </motion.div>

      <div className="space-y-12">
        {WORKFLOWS.map((workflow, index) => {
          const Icon = iconMap[workflow.icon] || Play;
          
          return (
            <motion.div
              key={workflow.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-card border border-white/10 rounded-3xl p-6 md:p-10 relative overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-[0_0_40px_-10px_rgba(200,50,255,0.2)]"
            >
              <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${workflow.gradient} opacity-5 blur-[100px] group-hover:opacity-20 transition-opacity pointer-events-none`} />
              
              <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="md:w-1/3 flex flex-col items-start">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${workflow.gradient} flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-3">{workflow.title}</h2>
                  <p className="text-muted-foreground mb-6">{workflow.tagline}</p>
                  
                  <div className="mt-auto hidden md:block w-full">
                    <a
                      href={TOOL_URL_BY_NAME[workflow.tools[0]] ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-white text-black hover:bg-gray-200">
                        Start Workflow <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </div>

                <div className="md:w-2/3 bg-black/40 rounded-2xl p-6 md:p-8 border border-white/5">
                  <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    Step-by-Step Guide
                  </h3>
                  
                  <div className="space-y-6">
                    {workflow.steps.map((step, i) => (
                      <div key={i} className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-sm mt-0.5">
                          {i + 1}
                        </div>
                        <div className="pt-1">
                          <p className="text-white/90 text-lg leading-snug">{step}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 pt-6 border-t border-white/10">
                    <h4 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">Tools Required</h4>
                    <div className="flex flex-wrap gap-3">
                      {workflow.tools.map(tool => (
                        <a
                          key={tool}
                          href={TOOL_URL_BY_NAME[tool] ?? "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
                        >
                          <Zap className="w-4 h-4 text-primary" />
                          <span className="font-medium">{tool}</span>
                          <ExternalLink className="w-3 h-3 opacity-50" />
                        </a>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-8 md:hidden w-full">
                    <a
                      href={TOOL_URL_BY_NAME[workflow.tools[0]] ?? "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button className="w-full bg-white text-black hover:bg-gray-200">
                        Start Workflow <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
