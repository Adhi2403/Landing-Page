import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
// @ts-ignore
import Link from "next/link";
import type { ProductPageData } from "@/components/products/types";
import {
  Users, MonitorSmartphone, Headphones, Utensils, UserCheck,
  Calendar, LayoutGrid, Key, Store, FolderKanban, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionBadge } from "@/components/ui/section-badge";

const products = [
  // People
  {
    id: "hrms",
    name: "HRMS",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
    tag: "People",
    tagColor: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    description: "Complete employee lifecycle management — onboarding, payroll, leave, performance, and org charts.",
    useCase: "For HR Directors who want to spend less time on paperwork and more on people.",
  },
  {
    id: "visitor-management",
    name: "Visitor Management",
    icon: UserCheck,
    gradient: "from-teal-500 to-cyan-600",
    tag: "People",
    tagColor: "bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
    description: "Digital sign-ins, host notifications, badge printing, and full visitor logs for every office entry point.",
    useCase: "For Admins managing enterprise office security and compliance.",
  },
  // Workplace
  {
    id: "seating-arrangement",
    name: "Seating Arrangement",
    icon: LayoutGrid,
    gradient: "from-yellow-500 to-orange-500",
    tag: "Workplace",
    tagColor: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    description: "Interactive floor plans, hot-desking management, and hybrid work seat coordination.",
    useCase: "For Facilities teams managing flexible and hybrid office layouts.",
  },
  {
    id: "meeting-room",
    name: "Meeting Room Booking",
    icon: Calendar,
    gradient: "from-violet-500 to-purple-600",
    tag: "Workplace",
    tagColor: "bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    description: "Real-time room booking, equipment reservations, and automatic conflict resolution across all locations.",
    useCase: "For Facility teams eliminating double-bookings and ghost meetings.",
  },
  // Operations
  {
    id: "helpdesk",
    name: "Helpdesk",
    icon: Headphones,
    gradient: "from-orange-500 to-amber-500",
    tag: "Operations",
    tagColor: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    description: "Unified ticket queue for IT and facilities with automated routing and strict SLA enforcement.",
    useCase: "For Support Leads needing order in the chaos of Slack messages and email requests.",
  },
  {
    id: "asset-management",
    name: "Asset Management",
    icon: MonitorSmartphone,
    gradient: "from-purple-500 to-pink-500",
    tag: "Operations",
    tagColor: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    description: "Every device, license, and piece of hardware tracked from procurement to retirement.",
    useCase: "For IT Managers tired of losing expensive hardware across remote teams.",
  },
  {
    id: "vendor-management",
    name: "Vendor Management",
    icon: Store,
    gradient: "from-emerald-500 to-teal-600",
    tag: "Operations",
    tagColor: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    description: "Manage supplier contracts, track invoices, approve purchase orders, and evaluate vendor performance.",
    useCase: "For Procurement teams that need full visibility into vendor relationships and costs.",
  },
  {
    id: "license-store",
    name: "License Management",
    icon: Key,
    gradient: "from-rose-500 to-pink-600",
    tag: "Operations",
    tagColor: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    description: "Centralized software license catalog with auto-renewal alerts, usage tracking, and cost optimization.",
    useCase: "For IT Procurement teams cutting SaaS waste and staying compliant.",
  },
  // Productivity
  {
    id: "project-management",
    name: "Project Management",
    icon: FolderKanban,
    gradient: "from-sky-500 to-blue-600",
    tag: "Productivity",
    tagColor: "bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400",
    description: "Plan, track, and ship projects with Kanban boards, Gantt charts, and real-time team collaboration.",
    useCase: "For Operations leads who need full project visibility across teams.",
  },
  {
    id: "food-voting",
    name: "Food Voting",
    icon: Utensils,
    gradient: "from-rose-400 to-orange-400",
    tag: "Productivity",
    tagColor: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    description: "Let employees vote on daily menus, track dietary preferences, and reduce cafeteria waste with analytics.",
    useCase: "For Facility teams managing corporate cafeterias and employee satisfaction.",
  },
] as const satisfies ReadonlyArray<{
  id: ProductPageData["slug"];
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  gradient: string;
  tag: string;
  tagColor: string;
  description: string;
  useCase: string;
}>;

const tabs = ["All", "People", "Workplace", "Operations", "Productivity"];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");

  const filtered = activeTab === "All"
    ? products
    : products.filter(p => p.tag === activeTab);

  return (
    <section id="products" className="py-28 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]
          rounded-full bg-primary/3 dark:bg-primary/5 blur-[120px]" />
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
          <SectionBadge className="mb-3">Our Products</SectionBadge>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-4 mb-5
            text-gray-900 dark:text-white">
            Everything your enterprise needs.
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Nine deeply integrated modules. One platform. Zero context switching.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-gray-900 dark:bg-white text-white dark:text-gray-900 shadow-md"
                  : "bg-gray-100 dark:bg-white/5 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-white/10"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mx-auto"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => {
              const Icon = product.icon;
              return (
                <Link key={product.id} href={`/products/${product.id}`} className="block">
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95, y: 16 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35, delay: i * 0.04 }}
                    whileHover={{ y: -3, boxShadow: `0 12px 28px -6px rgba(0,0,0,0.08)` }}
                    className="group relative bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200
                      dark:border-white/8 p-6 cursor-pointer overflow-hidden
                      shadow-sm hover:border-gray-300 dark:hover:border-white/14 transition-all duration-300"
                  >
                    {/* Subtle background tint on hover */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                      bg-gray-50/80 dark:bg-white/[0.02] rounded-2xl pointer-events-none" />

                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-4">
                        <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${product.gradient}
                          flex items-center justify-center shadow-md`}>
                          <Icon className="w-5 h-5 text-white" />
                        </div>
                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${product.tagColor}`}>
                          {product.tag}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>

                      <div className="mt-4 flex items-center text-sm font-medium text-primary dark:text-blue-400
                        opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0
                        transition-all duration-300">
                        Learn more <ArrowRight className="ml-1.5 w-4 h-4" />
                      </div>
                    </div>
                  </motion.div>
                </Link>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
