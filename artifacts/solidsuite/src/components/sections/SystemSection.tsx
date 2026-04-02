import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, MonitorSmartphone, Headset, ArrowRight, Briefcase } from "lucide-react";

const scenarios = [
  {
    id: "onboarding",
    title: "Employee Onboarding",
    icon: <Users size={20} />,
    steps: [
      { module: "HRMS", text: "New hire marked as 'Hired'", icon: <Users size={16} />, color: "text-blue-500", bg: "bg-blue-500/20" },
      { module: "Asset", text: "MacBook & monitor auto-provisioned", icon: <MonitorSmartphone size={16} />, color: "text-purple-500", bg: "bg-purple-500/20" },
      { module: "Facilities", text: "Desk assigned in NYC office", icon: <Briefcase size={16} />, color: "text-emerald-500", bg: "bg-emerald-500/20" },
      { module: "Helpdesk", text: "IT welcome ticket created", icon: <Headset size={16} />, color: "text-orange-500", bg: "bg-orange-500/20" }
    ]
  },
  {
    id: "operations",
    title: "Daily Operations",
    icon: <Briefcase size={20} />,
    steps: [
      { module: "Asset", text: "Laptop battery failing", icon: <MonitorSmartphone size={16} />, color: "text-purple-500", bg: "bg-purple-500/20" },
      { module: "Helpdesk", text: "Auto-generates replacement ticket", icon: <Headset size={16} />, color: "text-orange-500", bg: "bg-orange-500/20" },
      { module: "HRMS", text: "Manager approves request", icon: <Users size={16} />, color: "text-blue-500", bg: "bg-blue-500/20" },
      { module: "Asset", text: "New asset registered & assigned", icon: <MonitorSmartphone size={16} />, color: "text-purple-500", bg: "bg-purple-500/20" }
    ]
  },
  {
    id: "facility",
    title: "Facility Management",
    icon: <Headset size={20} />,
    steps: [
      { module: "HRMS", text: "Employee reports office transfer", icon: <Users size={16} />, color: "text-blue-500", bg: "bg-blue-500/20" },
      { module: "Facilities", text: "Allocates new seating arrangement", icon: <Briefcase size={16} />, color: "text-emerald-500", bg: "bg-emerald-500/20" },
      { module: "Helpdesk", text: "IT moves desk equipment", icon: <Headset size={16} />, color: "text-orange-500", bg: "bg-orange-500/20" },
      { module: "Asset", text: "Location updated on all assets", icon: <MonitorSmartphone size={16} />, color: "text-purple-500", bg: "bg-purple-500/20" }
    ]
  }
];

export default function SystemSection() {
  const [activeTab, setActiveTab] = useState(scenarios[0].id);
  const activeScenario = scenarios.find(s => s.id === activeTab)!;

  return (
    <section className="py-24 bg-muted/20 border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">How it all connects.</h2>
          <p className="text-lg text-muted-foreground">The real power of Solidsuite isn't in individual modules—it's in the workflows between them.</p>
        </div>

        <div className="max-w-5xl mx-auto bg-card border border-border rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row min-h-[400px]">
          
          {/* Tabs */}
          <div className="w-full md:w-64 bg-muted/30 border-r border-border p-4 flex flex-col gap-2">
            <h4 className="font-medium text-sm text-muted-foreground mb-4 uppercase tracking-wider px-2 mt-2">Workflows</h4>
            {scenarios.map(scenario => (
              <button
                key={scenario.id}
                onClick={() => setActiveTab(scenario.id)}
                className={`flex items-center gap-3 w-full text-left px-4 py-3 rounded-lg transition-colors ${
                  activeTab === scenario.id 
                    ? 'bg-background shadow-sm border border-border font-medium' 
                    : 'hover:bg-muted text-muted-foreground'
                }`}
              >
                {scenario.icon}
                {scenario.title}
              </button>
            ))}
          </div>

          {/* Workflow Visualization */}
          <div className="flex-1 p-8 md:p-12 relative flex items-center bg-background overflow-hidden">
            {/* Connecting line */}
            <div className="absolute top-1/2 left-12 right-12 h-1 bg-border -translate-y-1/2 z-0 hidden md:block"></div>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="w-full relative z-10 flex flex-col md:flex-row justify-between gap-6 md:gap-0"
              >
                {activeScenario.steps.map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center group relative">
                    {/* Arrow for mobile */}
                    {idx > 0 && <ArrowRight className="md:hidden my-2 text-muted-foreground" size={20} />}
                    
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: idx * 0.15, type: "spring" }}
                      className="bg-card border border-border rounded-xl p-4 w-48 shadow-lg hover:shadow-xl transition-shadow relative"
                    >
                      <div className={`w-8 h-8 rounded-lg ${step.bg} ${step.color} flex items-center justify-center mb-3`}>
                        {step.icon}
                      </div>
                      <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">{step.module}</div>
                      <div className="text-sm font-medium leading-snug">{step.text}</div>
                    </motion.div>

                    {/* Animated dot on the line (desktop) */}
                    {idx < activeScenario.steps.length - 1 && (
                      <motion.div 
                        className="absolute top-1/2 -right-[calc(50%+1rem)] w-2 h-2 rounded-full bg-primary z-20 hidden md:block"
                        initial={{ left: "100%", opacity: 0 }}
                        animate={{ left: "200%", opacity: [0, 1, 1, 0] }}
                        transition={{ 
                          duration: 1.5, 
                          delay: idx * 0.15 + 0.5, 
                          repeat: Infinity, 
                          repeatDelay: 1 
                        }}
                      />
                    )}
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}