import { useState, useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background dark:from-primary/20 dark:via-background dark:to-background"></div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6 text-center mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/50 border border-border text-sm mb-8 text-muted-foreground backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            The Operating System for Modern Workplaces
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-foreground">
            One Suite.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Total Workplace Control.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop managing 8 disconnected tools. Solidsuite unifies HR, assets, helpdesk, and facilities into one coherent mission control center for enterprise teams.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto h-14 px-8 text-lg hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all group">
              Book a Demo
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto h-14 px-8 text-lg">
              Explore Modules
            </Button>
          </div>
        </motion.div>

        {/* Floating Cards with Parallax */}
        <div className="mt-20 relative h-[400px] w-full max-w-5xl mx-auto hidden md:block">
          <motion.div 
            className="absolute top-10 left-10 p-4 rounded-xl border border-border bg-card/80 backdrop-blur-xl shadow-xl w-64"
            animate={{ 
              x: mousePos.x * -20,
              y: mousePos.y * -20,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center text-primary">HR</div>
              <div className="font-medium">HRMS</div>
            </div>
            <div className="space-y-2">
              <div className="h-2 bg-muted rounded w-full"></div>
              <div className="h-2 bg-muted rounded w-4/5"></div>
              <div className="h-2 bg-muted rounded w-full"></div>
            </div>
          </motion.div>

          <motion.div 
            className="absolute bottom-10 right-10 p-4 rounded-xl border border-border bg-card/80 backdrop-blur-xl shadow-xl w-64"
            animate={{ 
              x: mousePos.x * 20,
              y: mousePos.y * 20,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-8 rounded bg-accent/20 flex items-center justify-center text-accent">AS</div>
              <div className="font-medium">Assets</div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-16 bg-muted rounded"></div>
              <div className="h-16 bg-muted rounded"></div>
            </div>
          </motion.div>

          <motion.div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-1 rounded-2xl border border-primary/30 bg-card shadow-[0_0_50px_rgba(59,130,246,0.15)] w-[600px] h-[350px] overflow-hidden"
            animate={{ 
              x: `calc(-50% + ${mousePos.x * 10}px)`,
              y: `calc(-50% + ${mousePos.y * 10}px)`,
            }}
            transition={{ type: "spring", stiffness: 100, damping: 30 }}
          >
            <div className="w-full h-full bg-background rounded-xl flex flex-col">
              <div className="h-12 border-b border-border flex items-center px-4 gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-destructive/50"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="ml-4 px-3 py-1 rounded bg-muted text-xs text-muted-foreground w-64 flex justify-between">
                  <span>solidsuite.com/dashboard</span>
                  <span className="opacity-50">⌘K</span>
                </div>
              </div>
              <div className="flex-1 flex p-4 gap-4">
                <div className="w-48 flex flex-col gap-2">
                  <div className="h-8 bg-muted rounded mb-4"></div>
                  <div className="h-6 bg-muted/50 rounded"></div>
                  <div className="h-6 bg-muted/50 rounded"></div>
                  <div className="h-6 bg-muted/50 rounded"></div>
                </div>
                <div className="flex-1 flex flex-col gap-4">
                  <div className="flex gap-4">
                    <div className="flex-1 h-24 bg-card border border-border rounded-lg p-3">
                      <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                      <div className="h-8 w-1/3 bg-primary/20 rounded"></div>
                    </div>
                    <div className="flex-1 h-24 bg-card border border-border rounded-lg p-3">
                      <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                      <div className="h-8 w-1/3 bg-accent/20 rounded"></div>
                    </div>
                  </div>
                  <div className="flex-1 bg-card border border-border rounded-lg p-4">
                     <div className="h-full w-full rounded border border-dashed border-border bg-muted/20 flex items-end p-4 gap-2">
                        <div className="w-full h-[30%] bg-primary/30 rounded-t"></div>
                        <div className="w-full h-[60%] bg-primary/30 rounded-t"></div>
                        <div className="w-full h-[40%] bg-primary/30 rounded-t"></div>
                        <div className="w-full h-[80%] bg-primary/40 rounded-t"></div>
                        <div className="w-full h-[50%] bg-primary/30 rounded-t"></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}