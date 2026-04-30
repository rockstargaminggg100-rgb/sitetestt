import { useEffect } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlaySquare, Sparkles, Zap, TrendingUp, Users } from "lucide-react";
import { WORKFLOWS, TOOLS } from "@/lib/data";

export default function Home() {
  useEffect(() => {
    document.title = "ShortsAI Hub | Automate YouTube Shorts";
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden px-4">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />

        <div className="container mx-auto relative z-10 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-primary mb-8"
          >
            <Sparkles className="w-4 h-4" />
            <span>The creator's late-night studio</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black tracking-tight text-white mb-6 leading-[1.1]"
          >
            Create Viral YouTube Shorts <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Automatically</span> using AI
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto"
          >
            No editing skills needed. Copy proven workflows. Go from idea to viral video in minutes using the best free AI tools.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/workflows" className="w-full sm:w-auto">
              <Button size="lg" className="w-full h-14 px-8 text-lg font-bold bg-white text-black hover:bg-gray-200 hover:scale-105 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                Start Creating
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link href="/tools" className="w-full sm:w-auto">
              <Button size="lg" variant="outline" className="w-full h-14 px-8 text-lg font-bold border-white/20 hover:bg-white/5">
                Explore AI Tools
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Workflows */}
      <section className="py-24 px-4 bg-black/40 border-y border-white/5 relative">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Proven Workflows</h2>
              <p className="text-muted-foreground text-lg max-w-xl">Steal these step-by-step blueprints to generate massive views.</p>
            </div>
            <Link href="/workflows">
              <Button variant="ghost" className="text-primary hover:text-primary/80 hover:bg-primary/10">
                View all workflows <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WORKFLOWS.map((workflow, index) => (
              <motion.div
                key={workflow.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative"
              >
                <Link href="/workflows">
                  <div className="relative h-full bg-card border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(200,50,255,0.3)] hover:border-primary/50 overflow-hidden flex flex-col">
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${workflow.gradient} opacity-10 blur-3xl rounded-full group-hover:opacity-30 transition-opacity`} />
                    
                    <h3 className="text-xl font-bold text-white mb-2">{workflow.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">{workflow.tagline}</p>
                    
                    <div className="space-y-3 mb-6">
                      {workflow.steps.slice(0, 2).map((step, i) => (
                        <div key={i} className="flex items-center gap-3 text-sm">
                          <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center text-xs text-white/70">
                            {i + 1}
                          </div>
                          <span className="text-white/80">{step}</span>
                        </div>
                      ))}
                      <div className="text-sm text-primary font-medium pl-9">
                        + {workflow.steps.length - 2} more steps
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-auto pt-4 border-t border-white/5">
                      <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">Tools:</span>
                      <div className="flex gap-2">
                        {workflow.tools.slice(0, 2).map(t => (
                          <span key={t} className="text-xs px-2 py-1 rounded bg-white/5 text-white/70">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Free AI Tools */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">The Creator Stack</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Everything you need to automate your content creation process.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {TOOLS.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <Link href="/tools">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-5 text-center hover:bg-white/10 transition-colors h-full flex flex-col items-center justify-center gap-3 group">
                    <div className="w-12 h-12 rounded-full bg-black/50 border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Zap className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-white">{tool.name}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats/Social Proof */}
      <section className="py-24 px-4 bg-primary/5 border-t border-white/5 relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-2">
                <TrendingUp className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-4xl font-black text-white">10x</h4>
              <p className="text-muted-foreground font-medium">Faster Production</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mb-2">
                <PlaySquare className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-4xl font-black text-white">1M+</h4>
              <p className="text-muted-foreground font-medium">Potential Views</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-2">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
              <h4 className="text-4xl font-black text-white">Zero</h4>
              <p className="text-muted-foreground font-medium">Editing Skills Required</p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
