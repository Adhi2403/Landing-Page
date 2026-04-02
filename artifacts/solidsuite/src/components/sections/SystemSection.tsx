import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, MonitorSmartphone, Headphones, LayoutGrid, Calendar,
  FolderKanban, UserCheck, ArrowRight, CheckCircle2
} from "lucide-react";

const scenarios = [
  {
    id: "onboarding",
    title: "Employee Onboarding",
    subtitle: "From hire to fully operational in hours",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800/40",
    steps: [
      {
        module: "HRMS",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-50 dark:bg-blue-900/30",
        border: "border-blue-200 dark:border-blue-800/40",
        action: "New hire marked as Hired",
        detail: "Sarah Kim · Engineering · Apr 8",
        triggers: "Triggers 4 automations",
      },
      {
        module: "Asset Mgmt",
        icon: MonitorSmartphone,
        color: "text-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/30",
        border: "border-purple-200 dark:border-purple-800/40",
        action: "MacBook & monitor provisioned",
        detail: "AST-4821 + AST-3102 assigned",
        triggers: "Auto-generated from role template",
      },
      {
        module: "Seating",
        icon: LayoutGrid,
        color: "text-yellow-500",
        bg: "bg-yellow-50 dark:bg-yellow-900/30",
        border: "border-yellow-200 dark:border-yellow-800/40",
        action: "Desk 4B-12 allocated",
        detail: "NYC Office · Floor 4 · Zone B",
        triggers: "Nearest to Engineering cluster",
      },
      {
        module: "Helpdesk",
        icon: Headphones,
        color: "text-orange-500",
        bg: "bg-orange-50 dark:bg-orange-900/30",
        border: "border-orange-200 dark:border-orange-800/40",
        action: "IT welcome ticket created",
        detail: "#2091 · Priority: High · Due: Apr 8",
        triggers: "Auto-assigned to IT Onboarding queue",
      },
    ],
  },
  {
    id: "operations",
    title: "Daily Operations",
    subtitle: "Automated asset lifecycle management",
    icon: FolderKanban,
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    border: "border-emerald-200 dark:border-emerald-800/40",
    steps: [
      {
        module: "Asset Mgmt",
        icon: MonitorSmartphone,
        color: "text-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/30",
        border: "border-purple-200 dark:border-purple-800/40",
        action: "Laptop flagged — battery < 20%",
        detail: "AST-4821 · MacBook Pro · James Owusu",
        triggers: "Health monitor alert triggered",
      },
      {
        module: "Helpdesk",
        icon: Headphones,
        color: "text-orange-500",
        bg: "bg-orange-50 dark:bg-orange-900/30",
        border: "border-orange-200 dark:border-orange-800/40",
        action: "Replacement ticket auto-generated",
        detail: "#2094 · Linked to AST-4821",
        triggers: "SLA: 48h · Auto-routed to IT",
      },
      {
        module: "HRMS",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-50 dark:bg-blue-900/30",
        border: "border-blue-200 dark:border-blue-800/40",
        action: "Manager approval requested",
        detail: "Budget: $2,499 · Awaiting sign-off",
        triggers: "Sent to Priya Nair for approval",
      },
      {
        module: "Asset Mgmt",
        icon: MonitorSmartphone,
        color: "text-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/30",
        border: "border-purple-200 dark:border-purple-800/40",
        action: "New asset registered & assigned",
        detail: "AST-5891 · MacBook Pro 14\" M3",
        triggers: "Old asset queued for refurbishment",
      },
    ],
  },
  {
    id: "facility",
    title: "Facility Management",
    subtitle: "Cross-module office operations",
    icon: Calendar,
    color: "text-violet-500",
    bg: "bg-violet-50 dark:bg-violet-900/20",
    border: "border-violet-200 dark:border-violet-800/40",
    steps: [
      {
        module: "HRMS",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-50 dark:bg-blue-900/30",
        border: "border-blue-200 dark:border-blue-800/40",
        action: "Employee transfer requested",
        detail: "Lena Fischer · NYC → London",
        triggers: "Effective May 1st",
      },
      {
        module: "Seating",
        icon: LayoutGrid,
        color: "text-yellow-500",
        bg: "bg-yellow-50 dark:bg-yellow-900/30",
        border: "border-yellow-200 dark:border-yellow-800/40",
        action: "London desk auto-allocated",
        detail: "LDN Office · Floor 2 · Hot desk 2C-5",
        triggers: "Checked against team proximity",
      },
      {
        module: "Visitor Mgmt",
        icon: UserCheck,
        color: "text-teal-500",
        bg: "bg-teal-50 dark:bg-teal-900/30",
        border: "border-teal-200 dark:border-teal-800/40",
        action: "London badge access provisioned",
        detail: "Zones: L2, L3, Server Room excluded",
        triggers: "Role-based access applied",
      },
      {
        module: "Asset Mgmt",
        icon: MonitorSmartphone,
        color: "text-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/30",
        border: "border-purple-200 dark:border-purple-800/40",
        action: "All assets location updated",
        detail: "3 assets transferred to London",
        triggers: "Depreciation schedule updated",
      },
    ],
  },
];

export default function SystemSection() {
  const [activeTab, setActiveTab] = useState(scenarios[0].id);
  const [activeStep, setActiveStep] = useState(0);

  const active = scenarios.find(s => s.id === activeTab)!;

  // Auto-advance steps
  useEffect(() => {
    setActiveStep(0);
    const interval = setInterval(() => {
      setActiveStep(prev => {
        if (prev >= active.steps.length - 1) {
          clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 1400);
    return () => clearInterval(interval);
  }, [activeTab, active.steps.length]);

  return (
    <section className="py-28 bg-white dark:bg-[#0B0F1A] border-y border-gray-100 dark:border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900 dark:text-white">
            How it all connects.
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            The real power isn't in individual modules — it's in the automated workflows between them.
          </p>
        </motion.div>

        {/* Scenario tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {scenarios.map(s => {
            const Icon = s.icon;
            const isActive = activeTab === s.id;
            return (
              <button
                key={s.id}
                onClick={() => setActiveTab(s.id)}
                className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                  isActive
                    ? `${s.bg} ${s.color} ${s.border} shadow-sm`
                    : "bg-gray-50 dark:bg-white/5 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/8 hover:bg-gray-100 dark:hover:bg-white/10"
                }`}
              >
                <Icon className="w-4 h-4" />
                {s.title}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="max-w-5xl mx-auto"
          >
            {/* Scenario label */}
            <div className="text-center mb-8">
              <p className="text-sm text-gray-400 dark:text-gray-500">{active.subtitle}</p>
            </div>

            {/* Flow steps */}
            <div className="relative">
              {/* Connecting track */}
              <div className="absolute top-10 left-0 right-0 h-0.5 bg-gray-100 dark:bg-white/5 hidden lg:block" />

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
                {active.steps.map((step, idx) => {
                  const Icon = step.icon;
                  const isVisible = idx <= activeStep;
                  const isCurrent = idx === activeStep;

                  return (
                    <div key={idx} className="flex flex-col items-center lg:items-stretch">
                      {/* Mobile arrow */}
                      {idx > 0 && (
                        <div className="lg:hidden flex justify-center my-2">
                          <ArrowRight className="w-4 h-4 text-gray-300 dark:text-gray-700 rotate-90" />
                        </div>
                      )}

                      {/* Desktop step number on track */}
                      <div className="hidden lg:flex justify-center mb-4 relative z-10">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={isVisible ? { scale: 1 } : { scale: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center
                            ${isVisible
                              ? "bg-white dark:bg-gray-900 border-blue-500"
                              : "bg-gray-100 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                            }`}
                        >
                          {isVisible && <CheckCircle2 className="w-3 h-3 text-blue-500" />}
                        </motion.div>
                      </div>

                      {/* Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 6 }}
                        transition={{ duration: 0.45, delay: idx * 0.05 }}
                        className={`flex-1 rounded-2xl border p-5 transition-all duration-300 ${
                          isVisible
                            ? `bg-white dark:bg-gray-900/80 ${step.border} shadow-md ${isCurrent ? "ring-2 ring-blue-500/30" : ""}`
                            : "bg-gray-50 dark:bg-gray-900/30 border-gray-100 dark:border-white/5"
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-4 ${step.bg}`}>
                          <Icon className={`w-4.5 h-4.5 ${step.color}`} />
                        </div>

                        <div className={`text-[10px] font-bold uppercase tracking-widest mb-1.5 ${step.color}`}>
                          {step.module}
                        </div>
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-2 leading-snug">
                          {step.action}
                        </p>
                        <p className="text-[11px] text-gray-400 dark:text-gray-500 mb-2.5 leading-relaxed">
                          {step.detail}
                        </p>
                        <div className={`text-[10px] px-2 py-1 rounded-md ${step.bg} ${step.color} font-medium`}>
                          {step.triggers}
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Replay prompt */}
            {activeStep >= active.steps.length - 1 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="flex justify-center mt-8"
              >
                <button
                  onClick={() => setActiveStep(0)}
                  className="text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300
                    font-medium flex items-center gap-1.5 transition-colors"
                >
                  Replay flow
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
