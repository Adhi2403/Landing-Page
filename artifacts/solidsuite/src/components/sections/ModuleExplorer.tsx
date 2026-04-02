import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, MonitorSmartphone, Headset, Utensils, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const modules = [
  {
    id: "hrms",
    name: "HRMS",
    icon: <Users className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-400",
    textColor: "text-blue-500",
    bgLight: "bg-blue-500/10",
    title: "People Ops, simplified.",
    description: "Manage your entire employee lifecycle from onboarding to offboarding, payroll, and performance.",
    bullets: ["Automated onboarding flows", "Leave & attendance tracking", "Interactive org charts"],
    path: "/products/hrms"
  },
  {
    id: "assets",
    name: "Asset Management",
    icon: <MonitorSmartphone className="w-6 h-6" />,
    color: "from-purple-500 to-pink-500",
    textColor: "text-purple-500",
    bgLight: "bg-purple-500/10",
    title: "Track every device.",
    description: "Know exactly who has what, when it needs maintenance, and how much it's depreciated.",
    bullets: ["QR code scanning", "Lifecycle & depreciation", "Software license tracking"],
    path: "/products/asset-management"
  },
  {
    id: "helpdesk",
    name: "Helpdesk",
    icon: <Headset className="w-6 h-6" />,
    color: "from-orange-500 to-amber-400",
    textColor: "text-orange-500",
    bgLight: "bg-orange-500/10",
    title: "Resolve issues faster.",
    description: "A centralized ticketing system that intelligently routes requests to the right IT or facility agent.",
    bullets: ["SLA monitoring", "Automated ticket routing", "Self-service knowledge base"],
    path: "/products/helpdesk"
  },
  {
    id: "food",
    name: "Food Voting",
    icon: <Utensils className="w-6 h-6" />,
    color: "from-emerald-500 to-teal-400",
    textColor: "text-emerald-500",
    bgLight: "bg-emerald-500/10",
    title: "Happy teams, less waste.",
    description: "Let employees vote on cafeteria menus, track dietary preferences, and reduce food wastage.",
    bullets: ["Weekly menu voting", "Dietary restriction tracking", "Consumption analytics"],
    path: "/products/food-voting"
  }
];

export default function ModuleExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = modules[activeIdx];

  // Auto-cycle
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % modules.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">The Complete Suite</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Four powerful modules. One seamless experience. Click to explore.</p>
        </div>

        {/* Module Nav */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {modules.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setActiveIdx(idx)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full transition-all duration-300 border ${
                activeIdx === idx 
                  ? `bg-background border-border shadow-md ${mod.textColor}` 
                  : 'bg-transparent border-transparent text-muted-foreground hover:bg-muted'
              }`}
            >
              {mod.icon}
              <span className="font-medium">{mod.name}</span>
            </button>
          ))}
        </div>

        <div className="bg-card border border-border rounded-3xl shadow-2xl overflow-hidden max-w-6xl mx-auto relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col md:flex-row h-full"
            >
              {/* Left Content */}
              <div className="w-full md:w-5/12 p-8 md:p-12 flex flex-col justify-center border-r border-border">
                <div className={`w-12 h-12 rounded-xl ${active.bgLight} ${active.textColor} flex items-center justify-center mb-6`}>
                  {active.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4">{active.title}</h3>
                <p className="text-muted-foreground mb-8 leading-relaxed">{active.description}</p>
                
                <ul className="space-y-4 mb-10">
                  {active.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${active.color}`}></div>
                      <span className="text-sm font-medium">{bullet}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="mt-auto pt-4 border-t border-border">
                  <Button variant="ghost" className="group flex items-center gap-2 -ml-4 hover:bg-transparent">
                    <span className={active.textColor}>Explore {active.name}</span>
                    <ArrowRight className={`w-4 h-4 ${active.textColor} group-hover:translate-x-1 transition-transform`} />
                  </Button>
                </div>
              </div>

              {/* Right Visual */}
              <div className="w-full md:w-7/12 bg-muted/20 relative overflow-hidden flex items-center justify-center p-8">
                <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gradient-to-br ${active.color} opacity-10 blur-[100px] -translate-y-1/2 translate-x-1/3`}></div>
                
                <div className="w-full max-w-lg aspect-video rounded-xl bg-background border border-border shadow-2xl p-4 flex flex-col z-10">
                  {/* Mock UI Header */}
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                    <div className="h-4 w-24 bg-muted rounded"></div>
                    <div className="flex gap-2">
                      <div className="h-6 w-6 rounded-full bg-muted"></div>
                      <div className="h-6 w-16 rounded bg-muted"></div>
                    </div>
                  </div>
                  
                  {/* Mock UI Content varies slightly by active module to feel different */}
                  <div className="flex-1 flex gap-4">
                    <div className="w-1/3 space-y-3">
                      <div className="h-20 rounded bg-muted/50 border border-border"></div>
                      <div className="h-20 rounded bg-muted/50 border border-border"></div>
                    </div>
                    <div className="w-2/3 border border-border rounded bg-muted/30 p-4 flex flex-col justify-end">
                      <div className="flex items-end gap-2 h-32 w-full">
                        {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                          <div key={i} className={`flex-1 rounded-t bg-gradient-to-t ${active.color} opacity-70`} style={{ height: `${h}%` }}></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}