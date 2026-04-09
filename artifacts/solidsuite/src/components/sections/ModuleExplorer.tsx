import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
// @ts-ignore
import Link from "next/link";
import type { ProductPageData } from "@/components/products/types";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";
import {
  Users, Package, Headphones, Utensils, Calendar, Store, Key,
  LayoutGrid, UserCheck, FolderKanban, ArrowRight,
  Clock, Zap, Target,
} from "lucide-react";

const modules = [
  {
    id: "hrms",
    name: "HRMS",
    tagline: "Start with your people",
    icon: Users,
    color: "from-blue-500 to-cyan-400",
    textColor: "text-blue-600 dark:text-blue-400",
    bgLight: "bg-blue-50 dark:bg-blue-900/30",
    borderColor: "border-blue-200 dark:border-blue-800/40",
    fitIn: "Morning — Employee Entry",
    fitIcon: Clock,
    what: "Manage your entire employee lifecycle — onboarding, attendance, leave, payroll, and org structure — in one unified system.",
    bullets: [
      "Automated onboarding & offboarding flows",
      "Leave, attendance & shift tracking",
      "Org charts, roles & reporting lines",
    ],
    preview: {
      type: "employees",
      stats: [
        { label: "Total Employees", value: "248" },
        { label: "On Leave Today", value: "12" },
        { label: "New Hires (MTD)", value: "6" },
      ],
      list: [
        { name: "Sarah Kim", dept: "Engineering", status: "In Office", color: "bg-blue-500" },
        { name: "James Owusu", dept: "Product", status: "Remote", color: "bg-purple-500" },
        { name: "Priya Nair", dept: "Finance", status: "On Leave", color: "bg-orange-500" },
      ],
    },
  },
  {
    id: "asset-management",
    name: "Asset Management",
    tagline: "Equip your workforce",
    icon: Package,
    color: "from-purple-500 to-pink-400",
    textColor: "text-purple-600 dark:text-purple-400",
    bgLight: "bg-purple-50 dark:bg-purple-900/30",
    borderColor: "border-purple-200 dark:border-purple-800/40",
    fitIn: "Midday — Work Execution",
    fitIcon: Zap,
    what: "Track every device, tool, and piece of equipment from purchase to retirement. Know who has what, where it is, and when it needs service.",
    bullets: [
      "QR code scanning & asset tagging",
      "Lifecycle tracking & depreciation",
      "Maintenance schedules & health alerts",
    ],
    preview: {
      type: "assets",
      stats: [
        { label: "Total Assets", value: "1,247" },
        { label: "Checked Out", value: "934" },
        { label: "Due for Service", value: "18" },
      ],
      list: [
        { name: "MacBook Pro 14\" M3", dept: "AST-5891", status: "Assigned", color: "bg-purple-500" },
        { name: "Dell Monitor 27\"", dept: "AST-3102", status: "Available", color: "bg-green-500" },
        { name: "Logitech MX Keys", dept: "AST-2047", status: "In Repair", color: "bg-orange-500" },
      ],
    },
  },
  {
    id: "helpdesk",
    name: "Helpdesk",
    tagline: "Keep operations running smoothly",
    icon: Headphones,
    color: "from-orange-500 to-amber-400",
    textColor: "text-orange-600 dark:text-orange-400",
    bgLight: "bg-orange-50 dark:bg-orange-900/30",
    borderColor: "border-orange-200 dark:border-orange-800/40",
    fitIn: "Midday — Work Execution",
    fitIcon: Zap,
    what: "A centralized IT and facilities ticketing system. Requests are auto-routed to the right team with SLA tracking and a self-service knowledge base.",
    bullets: [
      "Auto-routing by category, floor & priority",
      "SLA monitoring with escalation rules",
      "Self-service portal & knowledge base",
    ],
    preview: {
      type: "tickets",
      stats: [
        { label: "Open Tickets", value: "23" },
        { label: "Resolved Today", value: "41" },
        { label: "Avg. Resolution", value: "28m" },
      ],
      list: [
        { name: "Printer offline — Floor 3", dept: "#2094 · IT", status: "In Progress", color: "bg-orange-500" },
        { name: "AC not working — Conf. B", dept: "#2092 · Facilities", status: "Open", color: "bg-red-500" },
        { name: "VPN setup for new hire", dept: "#2091 · IT", status: "Resolved", color: "bg-green-500" },
      ],
    },
  },
  {
    id: "vendor-management",
    name: "Vendor Management",
    tagline: "Control every supplier touchpoint",
    icon: Store,
    color: "from-emerald-500 to-teal-500",
    textColor: "text-emerald-600 dark:text-emerald-400",
    bgLight: "bg-emerald-50 dark:bg-emerald-900/30",
    borderColor: "border-emerald-200 dark:border-emerald-800/40",
    fitIn: "Midday — Work Execution",
    fitIcon: Zap,
    what: "Manage contracts, purchase orders, invoices, and vendor performance from one control center. Keep procurement predictable and transparent.",
    bullets: [
      "Centralized contracts & renewal reminders",
      "Invoice workflows with approval tracking",
      "Vendor scorecards & SLA performance",
    ],
    preview: {
      type: "vendor",
      stats: [
        { label: "Active Vendors", value: "86" },
        { label: "Open PO", value: "21" },
        { label: "Expiring Contracts", value: "7" },
      ],
      list: [
        { name: "CloudServe Ltd.", dept: "Contract renews in 21 days", status: "Review", color: "bg-emerald-500" },
        { name: "Northwind Supplies", dept: "PO-1048 · Awaiting approval", status: "Pending", color: "bg-orange-500" },
        { name: "ByteWave Systems", dept: "SLA 99.8% · Q2", status: "Healthy", color: "bg-teal-500" },
      ],
    },
  },
  {
    id: "license-store",
    name: "License Management",
    tagline: "Optimize software spend",
    icon: Key,
    color: "from-rose-500 to-pink-500",
    textColor: "text-rose-600 dark:text-rose-400",
    bgLight: "bg-rose-50 dark:bg-rose-900/30",
    borderColor: "border-rose-200 dark:border-rose-800/40",
    fitIn: "End of Day — Insights",
    fitIcon: Target,
    what: "Track software licenses, renewals, and usage trends in one place. Prevent overbuying while staying compliant across teams.",
    bullets: [
      "Renewal alerts before expiry dates",
      "Usage insights by department & tool",
      "Compliance-ready software audit trail",
    ],
    preview: {
      type: "license",
      stats: [
        { label: "Active Licenses", value: "1,932" },
        { label: "Unused Seats", value: "143" },
        { label: "Renewals This Month", value: "12" },
      ],
      list: [
        { name: "Adobe Creative Cloud", dept: "120 seats · 18 unused", status: "Optimize", color: "bg-rose-500" },
        { name: "Atlassian Suite", dept: "340 seats · Renews in 14 days", status: "Renew", color: "bg-pink-500" },
        { name: "Slack Enterprise", dept: "620 seats · Fully utilized", status: "Healthy", color: "bg-green-500" },
      ],
    },
  },
  {
    id: "meeting-room",
    name: "Meeting Room",
    tagline: "Space when you need it",
    icon: Calendar,
    color: "from-violet-500 to-indigo-500",
    textColor: "text-violet-600 dark:text-violet-400",
    bgLight: "bg-violet-50 dark:bg-violet-900/30",
    borderColor: "border-violet-200 dark:border-violet-800/40",
    fitIn: "Midday — Work Execution",
    fitIcon: Zap,
    what: "Book meeting rooms in seconds. See real-time availability, manage recurring blocks, and automatically release rooms when no one shows up.",
    bullets: [
      "Real-time room availability calendar",
      "Auto-release on no-show (after 10 min)",
      "Recurring bookings & capacity rules",
    ],
    preview: {
      type: "rooms",
      stats: [
        { label: "Total Rooms", value: "14" },
        { label: "Booked Now", value: "9" },
        { label: "Available", value: "5" },
      ],
      list: [
        { name: "Boardroom A · Floor 5", dept: "2:00–4:00 PM · 12 seats", status: "Booked", color: "bg-violet-500" },
        { name: "Focus Room B · Floor 3", dept: "Available · 4 seats", status: "Free", color: "bg-green-500" },
        { name: "Training Room · Floor 2", dept: "All day · 30 seats", status: "Booked", color: "bg-violet-500" },
      ],
    },
  },
  {
    id: "seating-arrangement",
    name: "Seating Arrangement",
    tagline: "A place for everyone",
    icon: LayoutGrid,
    color: "from-yellow-500 to-orange-400",
    textColor: "text-yellow-600 dark:text-yellow-500",
    bgLight: "bg-yellow-50 dark:bg-yellow-900/30",
    borderColor: "border-yellow-200 dark:border-yellow-800/40",
    fitIn: "Morning — Employee Entry",
    fitIcon: Clock,
    what: "Assign, manage, and visualize every desk in every office. Hot-desking, permanent seats, and team clusters — all on an interactive floor plan.",
    bullets: [
      "Interactive floor plan with drag-and-drop",
      "Hot-desk booking & permanent allocations",
      "Team proximity & neighborhood planning",
    ],
    preview: {
      type: "seats",
      stats: [
        { label: "Total Desks", value: "320" },
        { label: "Occupied Today", value: "218" },
        { label: "Hot Desks Available", value: "42" },
      ],
      list: [
        { name: "Floor 4 · Zone B", dept: "Engineering cluster · 48 desks", status: "94% full", color: "bg-yellow-500" },
        { name: "Floor 3 · Zone A", dept: "Product & Design · 32 desks", status: "75% full", color: "bg-orange-500" },
        { name: "Floor 2 · Open Zone", dept: "Hot desks · 40 desks", status: "55% full", color: "bg-green-500" },
      ],
    },
  },
  {
    id: "visitor-management",
    name: "Visitor Management",
    tagline: "Secure from day one",
    icon: UserCheck,
    color: "from-teal-500 to-cyan-400",
    textColor: "text-teal-600 dark:text-teal-400",
    bgLight: "bg-teal-50 dark:bg-teal-900/30",
    borderColor: "border-teal-200 dark:border-teal-800/40",
    fitIn: "Morning — Employee Entry",
    fitIcon: Clock,
    what: "Digitize your front desk. Pre-register guests, issue QR-based badges, notify hosts automatically, and keep a full audit trail of everyone who enters.",
    bullets: [
      "Pre-registration & QR badge printing",
      "Instant host notification on arrival",
      "Full entry/exit audit log",
    ],
    preview: {
      type: "visitors",
      stats: [
        { label: "Visitors Today", value: "24" },
        { label: "Pre-registered", value: "18" },
        { label: "Checked In", value: "16" },
      ],
      list: [
        { name: "Marcus Webb", dept: "Client · Apollo Inc", status: "Checked In", color: "bg-teal-500" },
        { name: "Priya Sharma", dept: "Interview · Engineering", status: "Checked In", color: "bg-teal-500" },
        { name: "Leo Chen", dept: "Vendor · CloudOps", status: "Expected 3PM", color: "bg-gray-400" },
      ],
    },
  },
  {
    id: "food-voting",
    name: "Food Voting",
    tagline: "Keep the team energized",
    icon: Utensils,
    color: "from-rose-500 to-pink-400",
    textColor: "text-rose-600 dark:text-rose-400",
    bgLight: "bg-rose-50 dark:bg-rose-900/30",
    borderColor: "border-rose-200 dark:border-rose-800/40",
    fitIn: "Afternoon — Operations",
    fitIcon: Target,
    what: "Let employees vote on daily cafeteria menus, track dietary preferences, and reduce food waste with data-driven meal planning for your kitchen team.",
    bullets: [
      "Daily menu voting with live results",
      "Dietary restriction & allergy tracking",
      "Consumption analytics & waste reduction",
    ],
    preview: {
      type: "food",
      stats: [
        { label: "Today's Votes", value: "142" },
        { label: "Menu Items", value: "8" },
        { label: "Participation", value: "76%" },
      ],
      list: [
        { name: "Butter Chicken + Rice", dept: "48 votes · Most popular", status: "Leading", color: "bg-rose-500" },
        { name: "Mediterranean Bowl", dept: "37 votes · Vegetarian", status: "Popular", color: "bg-orange-400" },
        { name: "Grilled Salmon", dept: "29 votes · Gluten-free", status: "Trending", color: "bg-pink-400" },
      ],
    },
  },
  {
    id: "project-management",
    name: "Project Management",
    tagline: "Close the loop on work",
    icon: FolderKanban,
    color: "from-sky-500 to-blue-500",
    textColor: "text-sky-600 dark:text-sky-400",
    bgLight: "bg-sky-50 dark:bg-sky-900/30",
    borderColor: "border-sky-200 dark:border-sky-800/40",
    fitIn: "End of Day — Insights",
    fitIcon: Target,
    what: "Plan, track, and deliver projects across teams. Kanban boards, sprint planning, milestone tracking, and cross-department dependencies in one place.",
    bullets: [
      "Kanban, list & timeline views",
      "Sprint planning & backlog management",
      "Cross-department dependency mapping",
    ],
    preview: {
      type: "projects",
      stats: [
        { label: "Active Projects", value: "12" },
        { label: "Tasks This Sprint", value: "74" },
        { label: "Overdue Tasks", value: "3" },
      ],
      list: [
        { name: "Q2 Office Expansion", dept: "14/20 tasks · On track", status: "In Progress", color: "bg-sky-500" },
        { name: "HR System Migration", dept: "8/15 tasks · Delayed", status: "At Risk", color: "bg-orange-500" },
        { name: "Vendor Onboarding", dept: "12/12 tasks · Done", status: "Complete", color: "bg-green-500" },
      ],
    },
  },
] as const satisfies ReadonlyArray<{
  id: ProductPageData["slug"];
  name: string;
  tagline: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  textColor: string;
  bgLight: string;
  borderColor: string;
  fitIn: string;
  fitIcon: React.ComponentType<{ className?: string }>;
  what: string;
  bullets: readonly string[];
  preview: {
    type: string;
    stats: readonly { label: string; value: string }[];
    list: readonly { name: string; dept: string; status: string; color: string }[];
  };
}>;

function ModulePreview({ mod }: { mod: (typeof modules)[number] }) {
  const { preview } = mod;
  return (
    <div className="w-full h-full flex flex-col gap-3 p-1">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2">
        {preview.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.35 }}
            className="bg-gray-50 dark:bg-white/5 rounded-xl p-3 text-center border border-gray-100 dark:border-white/8"
          >
            <p className={`text-lg font-bold ${mod.textColor}`}>{stat.value}</p>
            <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 leading-tight">{stat.label}</p>
          </motion.div>
        ))}
      </div>
      {/* List */}
      <div className="flex flex-col gap-2 flex-1">
        {preview.list.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.35 }}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-gray-50 dark:bg-white/[0.03]
              border border-gray-100 dark:border-white/8"
          >
            <div className={`w-2 h-2 rounded-full flex-shrink-0 ${item.color}`} />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate leading-none mb-0.5">{item.name}</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 truncate">{item.dept}</p>
            </div>
            <span className="text-[10px] font-semibold text-gray-400 dark:text-gray-500 flex-shrink-0">
              {item.status}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function ModuleExplorer() {
  const [activeIdx, setActiveIdx] = useState(0);
  const active = modules[activeIdx];
  const Icon = active.icon;
  const FitIcon = active.fitIcon;

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % modules.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SectionShell id="products" variant="default" showGrid>
      <div className="container mx-auto px-6 md:px-12">
        {/* Header */}
        <motion.div
          className="text-center max-w-2xl mx-auto mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionBadge className="mb-3">Products</SectionBadge>
          <h2 className="mt-4 mb-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Every module, a purpose.
          </h2>
          <p className="text-lg text-muted-foreground">
            Each tool fits a real moment in your workday. See exactly what it does and where it lives.
          </p>
        </motion.div>

        {/* Module nav — scrollable on mobile */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {modules.map((mod, idx) => {
            const ModIcon = mod.icon;
            return (
              <button
                key={mod.id}
                onClick={() => setActiveIdx(idx)}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                  activeIdx === idx
                    ? `${mod.bgLight} ${mod.textColor} ${mod.borderColor} shadow-sm`
                    : "border-border bg-muted/40 text-muted-foreground hover:bg-muted/60 dark:bg-muted/20 dark:hover:bg-muted/30"
                }`}
              >
                <ModIcon className="w-3.5 h-3.5" />
                {mod.name}
              </button>
            );
          })}
        </div>

        {/* Main card */}
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-border bg-card shadow-lg dark:bg-card/70 dark:shadow-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col lg:flex-row min-h-[480px]"
            >
              {/* LEFT: Content */}
              <div className="flex w-full flex-col justify-between border-b border-border p-8 md:p-10 lg:w-5/12 lg:border-b-0 lg:border-r">
                <div>
                  {/* Where it fits */}
                  <div className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 ${active.bgLight} ${active.textColor}`}>
                    <FitIcon className="w-3 h-3" />
                    {active.fitIn}
                  </div>

                  {/* Icon + name */}
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${active.bgLight}`}>
                      <Icon className={`w-5 h-5 ${active.textColor}`} />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">{active.name}</h3>
                  </div>

                  {/* Tagline */}
                  <p className={`text-lg font-semibold mb-4 ${active.textColor}`}>"{active.tagline}"</p>

                  {/* What it does */}
                  <p className="mb-6 text-sm leading-relaxed text-muted-foreground">{active.what}</p>

                  {/* Bullets */}
                  <ul className="space-y-2.5">
                    {active.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-br ${active.color}`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-6">
                  <Link href={`/products/${active.id}`} className={`group flex items-center gap-1.5 text-sm font-medium ${active.textColor}`}>
                    Explore {active.name}
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* RIGHT: Mini UI Preview */}
              <div className="relative flex w-full items-center justify-center overflow-hidden bg-muted/30 p-8 lg:w-7/12 dark:bg-muted/15">
                {/* Background gradient */}
                <div className={`absolute top-0 right-0 w-72 h-72 rounded-full bg-gradient-to-br ${active.color}
                  opacity-[0.08] blur-[80px] pointer-events-none`} />

                <div className="w-full max-w-lg z-10">
                  {/* Browser chrome */}
                  <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl dark:bg-card/80">
                    <div className="flex items-center gap-1.5 border-b border-border bg-muted/40 px-4 py-3 dark:bg-muted/25">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
                      <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                      <div className="mx-3 flex h-5 flex-1 items-center rounded bg-muted px-2 text-[10px] text-muted-foreground">
                        solidsuite.app / {active.id}
                      </div>
                    </div>
                    <div className="p-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={active.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <ModulePreview mod={active} />
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </SectionShell>
  );
}
