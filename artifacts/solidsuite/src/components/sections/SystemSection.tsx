import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";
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
    <SectionShell id="how-it-works" variant="elevated" showGrid>
      <div className="container mx-auto px-6 md:px-12">
        <div className="space-y-10">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <SectionBadge className="mb-3">How it works</SectionBadge>
              <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
                How Everything Works Together.
              </h2>
              <p className="text-lg text-muted-foreground">
                Workplace operations are interconnected. Solidsuite brings everything together.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-3">
              {scenarios.map((s) => {
                const Icon = s.icon;
                const isActive = activeTab === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveTab(s.id)}
                    className={`flex items-center gap-2.5 rounded-xl border px-5 py-2.5 text-sm font-medium transition-all ${
                      isActive
                        ? `${s.bg} ${s.color} ${s.border} shadow-sm`
                        : "border-border bg-muted/30 text-muted-foreground hover:bg-muted/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {s.title}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeTab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="text-sm text-muted-foreground"
              >
                {active.subtitle}
              </motion.p>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="max-w-none"
            >
              <div className="relative">
                <div className="absolute left-0 right-0 top-2 z-0 hidden h-0.5 bg-border lg:block" />

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-4">
                {active.steps.map((step, idx) => {
                  const Icon = step.icon;
                  const isVisible = idx <= activeStep;
                  const isCurrent = idx === activeStep;

                  return (
                    <div key={idx} className="relative z-10 flex flex-col items-center lg:items-stretch">
                      {/* Mobile arrow */}
                      {idx > 0 && (
                        <div className="lg:hidden flex justify-center my-2">
                          <ArrowRight className="h-4 w-4 rotate-90 text-border" />
                        </div>
                      )}

                      {/* Desktop step number on track */}
                      <div className="hidden lg:flex justify-center mb-4 relative z-10">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={isVisible ? { scale: 1 } : { scale: 0 }}
                          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                          className={`flex h-5 w-5 items-center justify-center rounded-full border-2
                            ${isVisible
                              ? "border-primary bg-card"
                              : "border-border bg-muted"
                            }`}
                        >
                          {isVisible && <CheckCircle2 className="h-3 w-3 text-primary" />}
                        </motion.div>
                      </div>

                      {/* Card */}
                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 6 }}
                        transition={{ duration: 0.45, delay: idx * 0.05 }}
                        className={`flex-1 rounded-2xl border p-5 transition-all duration-300 ${
                          isVisible
                            ? `border-border bg-card shadow-sm dark:bg-card/80 dark:shadow-none ${isCurrent ? "ring-2 ring-primary/25" : ""}`
                            : "border-border/50 bg-muted/30"
                        }`}
                      >
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-4 ${step.bg}`}>
                          <Icon className={`w-4.5 h-4.5 ${step.color}`} />
                        </div>

                        <div className={`text-[10px] font-bold uppercase tracking-widest mb-1.5 ${step.color}`}>
                          {step.module}
                        </div>
                        <p className="mb-2 text-sm font-semibold leading-snug text-foreground">
                          {step.action}
                        </p>
                        <p className="mb-2.5 text-[11px] leading-relaxed text-muted-foreground">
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
                  className="flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary/90"
                >
                  Replay flow
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
