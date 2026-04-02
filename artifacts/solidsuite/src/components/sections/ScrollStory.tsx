import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Database, AlertTriangle, CloudOff, FileQuestion, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function ScrollStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const chaosOpacity = useTransform(scrollYProgress, [0, 0.3, 0.4], [1, 1, 0]);
  const chaosScale = useTransform(scrollYProgress, [0, 0.4], [1, 1.5]);
  
  const mergeOpacity = useTransform(scrollYProgress, [0.3, 0.5, 0.7], [0, 1, 0]);
  const mergeScale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1]);

  const solutionOpacity = useTransform(scrollYProgress, [0.6, 0.8, 1], [0, 1, 1]);
  const solutionScale = useTransform(scrollYProgress, [0.6, 0.8], [0.9, 1]);

  return (
    <section ref={containerRef} className="h-[300vh] relative bg-background">
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 relative h-full flex flex-col items-center justify-center">
          
          {/* Step 1 & 2: Chaos */}
          <motion.div 
            style={{ opacity: chaosOpacity, scale: chaosScale }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
          >
            <div className="text-center mb-16 relative z-20">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-destructive mb-4">The Chaos of Disconnection</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">8 tools. 8 subscriptions. 8 sources of truth. 0 clarity.</p>
            </div>
            
            <div className="relative w-full max-w-3xl h-[400px]">
              <motion.div 
                className="absolute top-[10%] left-[20%] p-4 bg-card border border-destructive/30 rounded-xl shadow-lg w-48 rotate-[-6deg]"
                animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 mb-2 text-destructive"><AlertTriangle size={18} /> <span>HR System</span></div>
                <div className="h-2 bg-muted rounded w-full mb-1"></div>
                <div className="h-2 bg-muted rounded w-4/5"></div>
              </motion.div>
              
              <motion.div 
                className="absolute top-[40%] right-[15%] p-4 bg-card border border-amber-500/30 rounded-xl shadow-lg w-56 rotate-[4deg]"
                animate={{ y: [0, 15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 mb-2 text-amber-500"><CloudOff size={18} /> <span>Asset Tracker</span></div>
                <div className="h-2 bg-muted rounded w-full mb-1"></div>
                <div className="h-2 bg-muted rounded w-2/3"></div>
              </motion.div>
              
              <motion.div 
                className="absolute bottom-[15%] left-[30%] p-4 bg-card border border-orange-500/30 rounded-xl shadow-lg w-52 rotate-[-2deg]"
                animate={{ y: [0, -15, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 mb-2 text-orange-500"><FileQuestion size={18} /> <span>Helpdesk</span></div>
                <div className="h-2 bg-muted rounded w-full mb-1"></div>
                <div className="h-2 bg-muted rounded w-3/4"></div>
              </motion.div>

              <motion.div 
                className="absolute top-[20%] right-[40%] p-4 bg-card border border-red-500/30 rounded-xl shadow-lg w-40 rotate-[8deg] z-[-1]"
                animate={{ y: [0, 10, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2 mb-2 text-red-500"><Database size={18} /> <span>Spreadsheets</span></div>
                <div className="h-2 bg-muted rounded w-full mb-1"></div>
              </motion.div>
            </div>
          </motion.div>

          {/* Step 3: Merge */}
          <motion.div 
            style={{ opacity: mergeOpacity, scale: mergeScale }}
            className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none"
          >
            <div className="text-center mb-16 relative z-20">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Finding Order</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Breaking down silos. Connecting the disconnected.</p>
            </div>
            
            <div className="relative w-[300px] h-[300px] flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/40 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-accent/40 animate-[spin_15s_linear_infinite_reverse]"></div>
              <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center backdrop-blur-md border border-primary/50 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                <ArrowRight className="text-primary w-8 h-8 animate-pulse" />
              </div>
              
              {/* Converging particles */}
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                  initial={{ 
                    x: Math.cos(i * (Math.PI / 3)) * 200, 
                    y: Math.sin(i * (Math.PI / 3)) * 200,
                    opacity: 0
                  }}
                  animate={{ 
                    x: 0, 
                    y: 0,
                    opacity: [0, 1, 0]
                  }}
                  transition={{ 
                    duration: 2, 
                    repeat: Infinity, 
                    delay: i * 0.3,
                    ease: "circIn"
                  }}
                />
              ))}
            </div>
          </motion.div>

          {/* Step 4: Solution */}
          <motion.div 
            style={{ opacity: solutionOpacity, scale: solutionScale }}
            className="absolute inset-0 flex flex-col items-center justify-center z-30 pointer-events-none"
          >
            <div className="text-center mb-12 relative z-20">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Command & Control</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">One suite to rule them all. Clean, connected, intelligent.</p>
            </div>
            
            <div className="w-full max-w-4xl p-1 rounded-2xl bg-gradient-to-b from-primary/30 to-accent/10 shadow-[0_0_80px_rgba(59,130,246,0.2)]">
              <div className="bg-card border border-border rounded-xl p-6 h-[400px] flex flex-col pointer-events-auto">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded flex items-center justify-center text-primary-foreground font-bold">S</div>
                    <span className="font-semibold text-lg">Solidsuite</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="flex items-center gap-1 text-sm text-green-500 bg-green-500/10 px-2 py-1 rounded"><ShieldCheck size={14} /> System Healthy</span>
                  </div>
                </div>
                
                <div className="flex gap-6 flex-1">
                  <div className="w-48 space-y-2 border-r border-border pr-4">
                    {['HRMS', 'Assets', 'Helpdesk', 'Facilities'].map((item, i) => (
                      <div key={item} className={`p-2 rounded flex items-center gap-2 text-sm ${i === 0 ? 'bg-primary/10 text-primary font-medium' : 'text-muted-foreground'}`}>
                        <CheckCircle2 size={14} className={i === 0 ? 'text-primary' : 'text-muted-foreground/50'} />
                        {item}
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <div className="bg-muted/30 rounded-lg p-4 border border-border">
                      <div className="h-4 w-1/3 bg-muted rounded mb-4"></div>
                      <div className="flex items-end gap-2 h-24 mt-8">
                        {[40, 70, 45, 90, 65, 85].map((h, i) => (
                          <div key={i} className="flex-1 bg-primary/40 rounded-t" style={{ height: `${h}%` }}></div>
                        ))}
                      </div>
                    </div>
                    <div className="bg-muted/30 rounded-lg p-4 border border-border flex flex-col justify-between">
                      <div className="h-4 w-1/2 bg-muted rounded mb-2"></div>
                      <div className="space-y-3 mt-4">
                        {[1, 2, 3].map(i => (
                          <div key={i} className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-accent/20"></div>
                            <div className="h-2 flex-1 bg-muted rounded"></div>
                          </div>
                        ))}
                      </div>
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