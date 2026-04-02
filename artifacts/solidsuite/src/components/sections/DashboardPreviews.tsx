import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const dashboards = [
  { id: "hrms", name: "HRMS" },
  { id: "assets", name: "Assets" },
  { id: "helpdesk", name: "Helpdesk" },
  { id: "food", name: "Food Voting" }
];

export default function DashboardPreviews() {
  const [activeDash, setActiveDash] = useState(dashboards[0].id);

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Inside the Command Center</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Explore the meticulously crafted interfaces designed for speed and clarity.</p>
        </div>

        <div className="flex justify-center gap-2 mb-10 overflow-x-auto pb-4">
          {dashboards.map(dash => (
            <button
              key={dash.id}
              onClick={() => setActiveDash(dash.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors whitespace-nowrap ${
                activeDash === dash.id ? 'bg-primary text-primary-foreground' : 'bg-muted/50 hover:bg-muted text-muted-foreground'
              }`}
            >
              {dash.name}
            </button>
          ))}
        </div>

        <div className="relative w-full max-w-6xl mx-auto aspect-[16/9] md:aspect-[21/9] rounded-2xl border border-border bg-card shadow-2xl overflow-hidden flex flex-col">
          {/* Header Bar */}
          <div className="h-12 border-b border-border bg-muted/20 flex items-center px-4 gap-4 shrink-0">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-destructive/60"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/60"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/60"></div>
            </div>
            <div className="flex-1 flex justify-center">
              <div className="h-6 w-64 bg-background border border-border rounded-md px-3 flex items-center text-xs text-muted-foreground">
                solidsuite.app/{activeDash}
              </div>
            </div>
            <div className="w-6 h-6 rounded-full bg-primary/20"></div>
          </div>

          {/* Dynamic Content */}
          <div className="flex-1 flex relative overflow-hidden bg-background">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDash}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 flex p-6 gap-6"
              >
                {/* Sidebar Mock */}
                <div className="hidden md:flex w-48 flex-col gap-2 shrink-0">
                  <div className="h-8 bg-muted/50 rounded mb-4"></div>
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className={`h-8 rounded px-3 flex items-center ${i === 1 ? 'bg-primary/10 text-primary' : 'bg-transparent text-muted-foreground'}`}>
                      <div className="h-4 w-4 rounded bg-current/20 mr-2"></div>
                      <div className="h-3 w-24 bg-current/20 rounded"></div>
                    </div>
                  ))}
                </div>

                {/* Main Content Mock */}
                <div className="flex-1 flex flex-col gap-6 overflow-hidden">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="h-8 w-48 bg-foreground rounded mb-2"></div>
                      <div className="h-4 w-64 bg-muted-foreground/50 rounded"></div>
                    </div>
                    <div className="h-10 w-32 bg-primary/90 rounded"></div>
                  </div>

                  {/* Top Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 shrink-0">
                    {[1, 2, 3, 4].map((i) => (
                      <div key={i} className="bg-card border border-border rounded-xl p-4 shadow-sm">
                        <div className="h-4 w-20 bg-muted-foreground/30 rounded mb-4"></div>
                        <div className="h-8 w-16 bg-foreground rounded mb-2"></div>
                        <div className="h-3 w-24 bg-green-500/50 rounded"></div>
                      </div>
                    ))}
                  </div>

                  {/* Complex Data Area */}
                  <div className="flex-1 flex flex-col md:flex-row gap-6 min-h-0">
                    <div className="flex-[2] bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col">
                      <div className="h-5 w-32 bg-muted-foreground/50 rounded mb-6 shrink-0"></div>
                      <div className="flex-1 flex items-end gap-2 px-2">
                        {Array.from({ length: 12 }).map((_, i) => (
                          <div key={i} className="flex-1 bg-primary/40 rounded-t hover:bg-primary/60 transition-colors" style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex-1 bg-card border border-border rounded-xl p-4 shadow-sm flex flex-col gap-4 overflow-hidden">
                      <div className="h-5 w-24 bg-muted-foreground/50 rounded shrink-0"></div>
                      <div className="flex-1 flex flex-col gap-3 overflow-hidden">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50">
                            <div className="w-8 h-8 rounded-full bg-accent/20 shrink-0"></div>
                            <div className="flex-1">
                              <div className="h-3 w-full bg-foreground rounded mb-1"></div>
                              <div className="h-2 w-2/3 bg-muted-foreground/50 rounded"></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}