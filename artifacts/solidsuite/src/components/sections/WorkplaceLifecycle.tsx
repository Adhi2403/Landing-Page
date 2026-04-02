import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, LayoutGrid, UserCheck, Calendar, Package,
  Headphones, Utensils, Store, Key, FolderKanban, BarChart3,
  Sunrise, Sun, CloudSun, Moon,
} from "lucide-react";

const phases = [
  {
    id: "morning",
    time: "Morning",
    label: "Employee Entry",
    icon: Sunrise,
    color: "text-amber-500",
    bg: "bg-amber-50 dark:bg-amber-900/20",
    border: "border-amber-200 dark:border-amber-800/30",
    accent: "from-amber-400 to-orange-400",
    tagBg: "bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400",
    description: "The workday begins. Employees check in, find their seats, and visitors are welcomed securely.",
    modules: [
      {
        name: "HRMS",
        icon: Users,
        color: "text-blue-500",
        bg: "bg-blue-50 dark:bg-blue-900/30",
        action: "Attendance recorded",
        detail: "Sarah Kim · Engineering · In office",
      },
      {
        name: "Seating",
        icon: LayoutGrid,
        color: "text-yellow-500",
        bg: "bg-yellow-50 dark:bg-yellow-900/30",
        action: "Desk assigned",
        detail: "Floor 4 · Desk 4B-12 · Near Engineering cluster",
      },
      {
        name: "Visitor Management",
        icon: UserCheck,
        color: "text-teal-500",
        bg: "bg-teal-50 dark:bg-teal-900/30",
        action: "Visitor checked in",
        detail: "Marcus Webb · Client Meeting · Badge issued",
      },
    ],
  },
  {
    id: "midday",
    time: "Midday",
    label: "Work Execution",
    icon: Sun,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/20",
    border: "border-blue-200 dark:border-blue-800/30",
    accent: "from-blue-400 to-indigo-500",
    tagBg: "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    description: "Work is in full swing. Rooms are booked, equipment is tracked, and support keeps operations moving.",
    modules: [
      {
        name: "Meeting Room",
        icon: Calendar,
        color: "text-violet-500",
        bg: "bg-violet-50 dark:bg-violet-900/30",
        action: "Room reserved",
        detail: "Boardroom B · 2:00–3:00 PM · 8 attendees",
      },
      {
        name: "Asset Management",
        icon: Package,
        color: "text-purple-500",
        bg: "bg-purple-50 dark:bg-purple-900/30",
        action: "Asset checked out",
        detail: "AST-4821 · MacBook Pro · James Owusu",
      },
      {
        name: "Helpdesk",
        icon: Headphones,
        color: "text-orange-500",
        bg: "bg-orange-50 dark:bg-orange-900/30",
        action: "Ticket resolved",
        detail: "#2094 · Printer on Floor 3 · 18 min SLA",
      },
    ],
  },
  {
    id: "afternoon",
    time: "Afternoon",
    label: "Operations",
    icon: CloudSun,
    color: "text-emerald-500",
    bg: "bg-emerald-50 dark:bg-emerald-900/20",
    border: "border-emerald-200 dark:border-emerald-800/30",
    accent: "from-emerald-400 to-teal-500",
    tagBg: "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
    description: "Teams vote for lunch, procurement reviews vendor contracts, and IT tracks license utilization.",
    modules: [
      {
        name: "Food Voting",
        icon: Utensils,
        color: "text-rose-500",
        bg: "bg-rose-50 dark:bg-rose-900/30",
        action: "Menu voted",
        detail: "Butter chicken leads · 48 votes · Closes 1 PM",
      },
      {
        name: "Vendor Management",
        icon: Store,
        color: "text-emerald-500",
        bg: "bg-emerald-50 dark:bg-emerald-900/30",
        action: "Invoice approved",
        detail: "Acme Supplies · INV-2031 · $4,200",
      },
      {
        name: "License Management",
        icon: Key,
        color: "text-pink-500",
        bg: "bg-pink-50 dark:bg-pink-900/30",
        action: "Renewal alert",
        detail: "Figma Pro · 12 seats · Renews in 7 days",
      },
    ],
  },
  {
    id: "eod",
    time: "End of Day",
    label: "Insights",
    icon: Moon,
    color: "text-indigo-500",
    bg: "bg-indigo-50 dark:bg-indigo-900/20",
    border: "border-indigo-200 dark:border-indigo-800/30",
    accent: "from-indigo-400 to-purple-500",
    tagBg: "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
    description: "Teams wrap up tasks, managers review sprint progress, and leadership reads cross-module insights.",
    modules: [
      {
        name: "Project Management",
        icon: FolderKanban,
        color: "text-sky-500",
        bg: "bg-sky-50 dark:bg-sky-900/30",
        action: "Sprint updated",
        detail: "Q2 Rollout · 14/20 tasks done · On track",
      },
      {
        name: "Dashboard Insights",
        icon: BarChart3,
        color: "text-indigo-500",
        bg: "bg-indigo-50 dark:bg-indigo-900/30",
        action: "Daily digest ready",
        detail: "248 employees · 94% desk occupancy · 3 open tickets",
      },
    ],
  },
];

export default function WorkplaceLifecycle() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [visibleModules, setVisibleModules] = useState(0);
  const active = phases[activeIdx];

  // Auto-advance through phases every 6s
  useEffect(() => {
    const timer = setTimeout(() => {
      setActiveIdx((prev) => (prev + 1) % phases.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [activeIdx]);

  // Stagger module cards in on phase change
  useEffect(() => {
    setVisibleModules(0);
    const timers = active.modules.map((_, i) =>
      setTimeout(() => setVisibleModules(i + 1), 400 + i * 350)
    );
    return () => timers.forEach(clearTimeout);
  }, [activeIdx, active.modules]);

  return (
    <section className="py-28 bg-gray-50 dark:bg-[#080c15] relative overflow-hidden">
      {/* Background blob */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          key={active.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2 }}
          className={`absolute top-0 right-[-10%] w-[700px] h-[700px] rounded-full blur-[160px]
            bg-gradient-to-br ${active.accent} opacity-[0.06]`}
        />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-xs font-semibold tracking-widest uppercase mb-3
            px-3 py-1 rounded-full bg-gray-200/80 dark:bg-white/8 text-gray-500 dark:text-gray-400">
            A Day in the Workplace
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-5
            text-gray-900 dark:text-white">
            Every moment, covered.
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Solidsuite runs quietly in the background of every workday — connecting the moments that matter.
          </p>
        </motion.div>

        {/* Phase tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {phases.map((phase, idx) => {
            const PhaseIcon = phase.icon;
            const isActive = idx === activeIdx;
            return (
              <button
                key={phase.id}
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium border transition-all duration-300 ${
                  isActive
                    ? `${phase.bg} ${phase.color} ${phase.border} shadow-sm`
                    : "bg-white dark:bg-white/5 text-gray-500 dark:text-gray-400 border-gray-200 dark:border-white/8 hover:bg-gray-100 dark:hover:bg-white/10"
                }`}
              >
                <PhaseIcon className="w-4 h-4" />
                <span>{phase.time}</span>
                <span className={`hidden sm:inline text-xs font-normal opacity-70`}>· {phase.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="max-w-5xl mx-auto"
          >
            {/* Phase description */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-10">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${active.bg} ${active.border} border`}>
                {(() => { const PhaseIcon = active.icon; return <PhaseIcon className={`w-5 h-5 ${active.color}`} />; })()}
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white text-lg">
                  {active.time} — {active.label}
                </p>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{active.description}</p>
              </div>
            </div>

            {/* Module cards */}
            <div className={`grid gap-4 ${active.modules.length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto" : "grid-cols-1 sm:grid-cols-3"}`}>
              {active.modules.map((mod, i) => {
                const ModIcon = mod.icon;
                const isVisible = i < visibleModules;
                return (
                  <motion.div
                    key={mod.name}
                    initial={{ opacity: 0, y: 16, scale: 0.97 }}
                    animate={isVisible ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.97 }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 240, damping: 22 }}
                    className="bg-white dark:bg-gray-900/80 rounded-2xl border border-gray-200 dark:border-white/8
                      p-5 shadow-sm flex flex-col gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${mod.bg}`}>
                        <ModIcon className={`w-4.5 h-4.5 ${mod.color}`} />
                      </div>
                      <span className={`text-xs font-bold uppercase tracking-widest ${mod.color}`}>
                        {mod.name}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-1">
                        {mod.action}
                      </p>
                      <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                        {mod.detail}
                      </p>
                    </div>
                    {/* Progress bar — animated in */}
                    <div className="h-1 rounded-full bg-gray-100 dark:bg-white/5 overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${active.accent} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isVisible ? { width: "100%" } : { width: 0 }}
                        transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Phase progress indicator */}
            <div className="flex justify-center gap-2 mt-10">
              {phases.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full transition-all duration-500 ${
                    idx === activeIdx
                      ? "w-6 h-1.5 bg-gray-900 dark:bg-white"
                      : "w-1.5 h-1.5 bg-gray-300 dark:bg-white/20"
                  }`}
                />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
