import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import {
  Users, MonitorSmartphone, Headphones, Utensils, UserCheck,
  Calendar, LayoutGrid, Key, DollarSign, FolderKanban, ArrowRight, X
} from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "project-management",
    name: "Project Management",
    icon: FolderKanban,
    gradient: "from-blue-500 to-indigo-600",
    glow: "rgba(99,102,241,0.25)",
    tag: "Operations",
    tagColor: "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
    description: "Plan, track, and ship projects with Kanban boards, Gantt charts, and real-time team collaboration.",
    useCase: "For Operations leads who need full project visibility across teams.",
    path: "/products/project-management",
  },
  {
    id: "finance",
    name: "Finance Management",
    icon: DollarSign,
    gradient: "from-emerald-500 to-teal-600",
    glow: "rgba(16,185,129,0.25)",
    tag: "Finance",
    tagColor: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400",
    description: "Budget tracking, expense approvals, invoice management, and financial reporting — all automated.",
    useCase: "For Finance teams that want less spreadsheet chaos and more strategic clarity.",
    path: "/products/finance",
  },
  {
    id: "hrms",
    name: "HRMS",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
    glow: "rgba(59,130,246,0.25)",
    tag: "HR",
    tagColor: "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    description: "Complete employee lifecycle management — onboarding, payroll, leave, performance, and org charts.",
    useCase: "For HR Directors who want to spend less time on paperwork and more on people.",
    path: "/products/hrms",
  },
  {
    id: "helpdesk",
    name: "Helpdesk",
    icon: Headphones,
    gradient: "from-orange-500 to-amber-500",
    glow: "rgba(249,115,22,0.25)",
    tag: "IT & Support",
    tagColor: "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    description: "Unified ticket queue for IT and facilities with automated routing and strict SLA enforcement.",
    useCase: "For Support Leads needing order in the chaos of Slack messages and email requests.",
    path: "/products/helpdesk",
  },
  {
    id: "asset-management",
    name: "Asset Management",
    icon: MonitorSmartphone,
    gradient: "from-purple-500 to-pink-500",
    glow: "rgba(168,85,247,0.25)",
    tag: "IT",
    tagColor: "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    description: "Every device, license, and piece of hardware tracked from procurement to retirement.",
    useCase: "For IT Managers tired of losing expensive hardware across remote teams.",
    path: "/products/asset-management",
  },
  {
    id: "visitor-management",
    name: "Visitor Management",
    icon: UserCheck,
    gradient: "from-teal-500 to-cyan-600",
    glow: "rgba(20,184,166,0.25)",
    tag: "Facilities",
    tagColor: "bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400",
    description: "Digital sign-ins, host notifications, badge printing, and visitor logs for every office entry point.",
    useCase: "For Admins managing enterprise office security and compliance.",
    path: "/products/visitor-management",
  },
  {
    id: "meeting-room",
    name: "Meeting Room",
    icon: Calendar,
    gradient: "from-violet-500 to-purple-600",
    glow: "rgba(139,92,246,0.25)",
    tag: "Facilities",
    tagColor: "bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400",
    description: "Real-time room booking, equipment reservations, and automatic conflict resolution across all locations.",
    useCase: "For Facility teams eliminating double-bookings and ghost meetings.",
    path: "/products/meeting-room",
  },
  {
    id: "seating-arrangement",
    name: "Seating Arrangement",
    icon: LayoutGrid,
    gradient: "from-yellow-500 to-orange-500",
    glow: "rgba(234,179,8,0.25)",
    tag: "Facilities",
    tagColor: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    description: "Interactive floor plans, hot-desking management, and hybrid work seat coordination.",
    useCase: "For Facilities teams managing flexible and hybrid office layouts.",
    path: "/products/seating-arrangement",
  },
  {
    id: "license-store",
    name: "License Store",
    icon: Key,
    gradient: "from-rose-500 to-pink-600",
    glow: "rgba(244,63,94,0.25)",
    tag: "IT",
    tagColor: "bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400",
    description: "Centralized software license catalog with auto-renewal alerts, usage tracking, and cost optimization.",
    useCase: "For IT Procurement teams cutting SaaS waste and staying compliant.",
    path: "/products/license-store",
  },
];

const tabs = ["All", "HR", "Finance", "IT", "IT & Support", "Operations", "Facilities"];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = activeTab === "All"
    ? products
    : products.filter(p => p.tag === activeTab);

  const selectedProduct = products.find(p => p.id === selected);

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
          <span className="inline-block text-xs font-semibold tracking-widest text-primary uppercase mb-3
            px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Our Products
          </span>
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
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  whileHover={{ y: -4, boxShadow: `0 20px 40px -8px ${product.glow}` }}
                  onClick={() => setSelected(product.id)}
                  className="group relative bg-white dark:bg-gray-900/70 rounded-2xl border border-gray-200
                    dark:border-white/8 p-6 cursor-pointer overflow-hidden
                    shadow-sm hover:shadow-xl transition-all duration-300"
                >
                  {/* Glow on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300
                    bg-gradient-to-br ${product.gradient} opacity-[0.03] rounded-2xl`} />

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

                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary
                      dark:group-hover:text-blue-400 transition-colors">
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
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
            />
            <motion.div
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.93 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <div className="relative bg-white dark:bg-gray-900 rounded-3xl shadow-2xl w-full max-w-lg p-8 border border-gray-200 dark:border-white/10">
                <button
                  onClick={() => setSelected(null)}
                  className="absolute top-5 right-5 w-8 h-8 rounded-full bg-gray-100 dark:bg-white/10
                    flex items-center justify-center text-gray-500 dark:text-gray-400
                    hover:bg-gray-200 dark:hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${selectedProduct.gradient}
                  flex items-center justify-center mb-6 shadow-lg`}>
                  <selectedProduct.icon className="w-7 h-7 text-white" />
                </div>

                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${selectedProduct.tagColor} mb-3 inline-block`}>
                  {selectedProduct.tag}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 mt-1">
                  {selectedProduct.name}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-5">
                  {selectedProduct.description}
                </p>

                <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-4 border border-gray-200 dark:border-white/8 mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Best for</p>
                  <p className="text-sm text-gray-700 dark:text-gray-300">{selectedProduct.useCase}</p>
                </div>

                <Link href={selectedProduct.path} onClick={() => setSelected(null)}>
                  <Button
                    className="w-full rounded-xl h-11 font-semibold bg-blue-600 hover:bg-blue-700
                      dark:bg-blue-600 dark:hover:bg-blue-500 text-white group"
                  >
                    Know More
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
