import { motion } from "framer-motion";
import { LayoutDashboard, Zap, Blocks, Lock, Workflow, Server } from "lucide-react";

const features = [
  {
    title: "Unified Dashboard",
    description: "See your entire organization at a glance. Cross-module reporting means HR data, IT assets, and facility requests live in one coherent view.",
    icon: <LayoutDashboard size={24} />,
    color: "text-blue-500",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    align: "left"
  },
  {
    title: "Real-time Insights",
    description: "Stop waiting for end-of-month reports. Get live data on employee sentiment, asset depreciation, and ticket resolution times.",
    icon: <Zap size={24} />,
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    align: "right"
  },
  {
    title: "Modular Architecture",
    description: "Start with what you need, turn on more modules as you grow. Everything is pre-integrated and shares the same foundational data.",
    icon: <Blocks size={24} />,
    color: "text-emerald-500",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    align: "left"
  },
  {
    title: "Role-based Access",
    description: "Enterprise-grade permissions. Give your CTO god-mode, HR admins their slice, and employees a focused portal with zero noise.",
    icon: <Lock size={24} />,
    color: "text-purple-500",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    align: "right"
  },
  {
    title: "Automation & Workflows",
    description: "When HR marks a new hire, IT automatically gets a ticket to provision a laptop, and facilities allocates a desk. True cross-department automation.",
    icon: <Workflow size={24} />,
    color: "text-rose-500",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    align: "left"
  },
  {
    title: "Scalable Infrastructure",
    description: "Built on a resilient microservices architecture. Whether you have 50 employees or 50,000, Solidsuite never breaks a sweat.",
    icon: <Server size={24} />,
    color: "text-indigo-500",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    align: "right"
  }
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-semibold tracking-wider text-primary uppercase mb-3">Enterprise Grade</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Designed for scale. Built for speed.</h3>
          <p className="text-lg text-muted-foreground">Every detail considered. Solidsuite replaces your fragmented tools with a singular, high-performance platform.</p>
        </div>

        <div className="space-y-24 md:space-y-32">
          {features.map((feature, idx) => (
            <div key={idx} className={`flex flex-col ${feature.align === 'right' ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 lg:gap-20`}>
              
              <div className="flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, x: feature.align === 'left' ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 border ${feature.border}`}>
                    {feature.icon}
                  </div>
                  <h4 className="text-2xl md:text-3xl font-bold mb-4">{feature.title}</h4>
                  <p className="text-lg text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              </div>
              
              <div className="flex-1 w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                  className={`aspect-video rounded-2xl bg-card border ${feature.border} shadow-xl relative overflow-hidden flex items-center justify-center p-6`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/50 z-0"></div>
                  
                  {/* Abstract mock UI representation */}
                  <div className="relative z-10 w-full h-full flex flex-col gap-4">
                    <div className="flex justify-between items-center pb-4 border-b border-border">
                      <div className="h-4 w-32 bg-muted rounded"></div>
                      <div className={`h-6 w-16 rounded-full ${feature.bg}`}></div>
                    </div>
                    <div className="flex-1 flex gap-4">
                      <div className="w-1/3 flex flex-col gap-2">
                        <div className="h-16 rounded border border-border bg-background"></div>
                        <div className="h-16 rounded border border-border bg-background"></div>
                      </div>
                      <div className="w-2/3 rounded border border-border bg-background flex items-end p-4 gap-2">
                         {[40, 70, 30, 80, 50].map((h, i) => (
                           <div key={i} className={`flex-1 rounded-t ${feature.bg} opacity-80`} style={{ height: `${h}%` }}></div>
                         ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}