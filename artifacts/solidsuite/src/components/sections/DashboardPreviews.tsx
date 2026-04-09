import { useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, TrendingDown, Users, Monitor, Ticket, Utensils } from "lucide-react";
import { SectionShell } from "@/components/sections/SectionShell";
import { SectionBadge } from "@/components/ui/section-badge";

/* ─── HRMS Data ─── */
const hrmsStats = [
  { label: "Total Employees", value: "248", delta: "+4 this month", up: true },
  { label: "On Leave Today", value: "12", delta: "5% of workforce", up: false },
  { label: "New Hires (Q2)", value: "18", delta: "+6 vs last Q", up: true },
  { label: "Retention Rate", value: "97.2%", delta: "+0.4% YoY", up: true },
];
const hrmsEmployees = [
  { name: "Sarah Kim", dept: "Engineering", status: "Active", avatar: "SK", color: "bg-blue-500" },
  { name: "Marcus Bell", dept: "Finance", status: "On Leave", avatar: "MB", color: "bg-purple-500" },
  { name: "Priya Nair", dept: "HR", status: "Active", avatar: "PN", color: "bg-teal-500" },
  { name: "James Owusu", dept: "Sales", status: "Active", avatar: "JO", color: "bg-orange-500" },
  { name: "Lena Fischer", dept: "Design", status: "Remote", avatar: "LF", color: "bg-pink-500" },
];
const hrmsBarData = [42, 68, 55, 81, 74, 90, 63, 78, 85, 71, 92, 88];
const hrmsMonths = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

/* ─── Assets Data ─── */
const assetStats = [
  { label: "Total Assets", value: "1,247", delta: "+23 this month", up: true },
  { label: "Assigned", value: "1,089", delta: "87% utilization", up: true },
  { label: "In Maintenance", value: "34", delta: "Avg 2.4 days", up: false },
  { label: "Retiring Soon", value: "16", delta: "In next 30 days", up: false },
];
const assetList = [
  { name: 'MacBook Pro 14"', id: "AST-4821", assignee: "Sarah Kim", status: "Active", statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  { name: "Dell 27\" Monitor", id: "AST-3102", assignee: "Marcus Bell", status: "In Store", statusColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  { name: "iPhone 15 Pro", id: "AST-5567", assignee: "Priya Nair", status: "Active", statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  { name: "Logitech MX Keys", id: "AST-2240", assignee: "James Owusu", status: "Maintenance", statusColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  { name: "Herman Miller Chair", id: "AST-1880", assignee: "Lena Fischer", status: "Active", statusColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
];
const assetCategories = [
  { label: "Laptops", pct: 78, color: "bg-blue-500" },
  { label: "Monitors", pct: 62, color: "bg-purple-500" },
  { label: "Phones", pct: 45, color: "bg-teal-500" },
  { label: "Furniture", pct: 91, color: "bg-orange-500" },
];

/* ─── Helpdesk Data ─── */
const helpdeskStats = [
  { label: "Open Tickets", value: "42", delta: "8 critical", up: false },
  { label: "Resolved Today", value: "27", delta: "+12% vs yesterday", up: true },
  { label: "Avg Resolution", value: "3.4h", delta: "SLA: 8h", up: true },
  { label: "CSAT Score", value: "94%", delta: "+2% this week", up: true },
];
const tickets = [
  { id: "#1082", title: "VPN access not working", priority: "Critical", priorityColor: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400", assignee: "IT Team", age: "2h" },
  { id: "#1081", title: "New laptop setup request", priority: "High", priorityColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400", assignee: "Marcus Bell", age: "5h" },
  { id: "#1079", title: "Printer offline — 3F", priority: "Medium", priorityColor: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400", assignee: "Facilities", age: "8h" },
  { id: "#1078", title: "Adobe license expired", priority: "High", priorityColor: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400", assignee: "IT Team", age: "1d" },
  { id: "#1075", title: "Email signature update", priority: "Low", priorityColor: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400", assignee: "Sarah Kim", age: "2d" },
];
const ticketBarData = [18, 24, 15, 31, 27, 22, 19, 28, 34, 27, 21, 25];

/* ─── Food Voting Data ─── */
const foodStats = [
  { label: "Today's Votes", value: "189", delta: "78% participation", up: true },
  { label: "Meals Planned", value: "234", delta: "For this week", up: true },
  { label: "Menu Items", value: "14", delta: "Incl. 6 vegan", up: true },
  { label: "Satisfaction", value: "91%", delta: "+3% vs last week", up: true },
];
const menuItems = [
  { name: "Grilled Chicken Bowl", votes: 84, pct: 89, tag: "High-Protein", tagColor: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  { name: "Paneer Tikka Wrap", votes: 72, pct: 76, tag: "Vegetarian", tagColor: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" },
  { name: "Caesar Salad", votes: 61, pct: 65, tag: "Low-Carb", tagColor: "bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400" },
  { name: "Pasta Primavera", votes: 55, pct: 58, tag: "Vegan", tagColor: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  { name: "Beef Steak Plate", votes: 48, pct: 51, tag: "Premium", tagColor: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
];

const dashboards = [
  { id: "hrms", name: "HRMS", icon: Users },
  { id: "assets", name: "Assets", icon: Monitor },
  { id: "helpdesk", name: "Helpdesk", icon: Ticket },
  { id: "food", name: "Food Voting", icon: Utensils },
];

function StatCard({ label, value, delta, up }: { label: string; value: string; delta: string; up: boolean }) {
  return (
    <div className="bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
      <p className="text-xs text-gray-400 dark:text-gray-500 mb-1.5">{label}</p>
      <p className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{value}</p>
      <p className={`text-xs flex items-center gap-1 ${up ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"}`}>
        {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {delta}
      </p>
    </div>
  );
}

function HRMSContent() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {hrmsStats.map(s => <StatCard key={s.label} {...s} />)}
      </div>
      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
        <div className="flex-1 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Headcount by Month</p>
            <span className="text-xs text-gray-400">2024</span>
          </div>
          <div className="flex items-end gap-1 h-28">
            {hrmsBarData.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className="w-full rounded-t bg-blue-500/80 hover:bg-blue-500 transition-colors"
                  style={{ height: `${(h / 100) * 100}%` }}
                />
                <span className="text-[9px] text-gray-400 hidden lg:block">{hrmsMonths[i]}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-64 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Recent Employees</p>
          <div className="space-y-2.5">
            {hrmsEmployees.map(emp => (
              <div key={emp.name} className="flex items-center gap-2.5">
                <div className={`w-7 h-7 rounded-full ${emp.color} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>
                  {emp.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{emp.name}</p>
                  <p className="text-[10px] text-gray-400 truncate">{emp.dept}</p>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${
                  emp.status === "Active" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" :
                  emp.status === "On Leave" ? "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" :
                  "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400"
                }`}>{emp.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AssetsContent() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {assetStats.map(s => <StatCard key={s.label} {...s} />)}
      </div>
      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
        <div className="flex-1 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm overflow-auto">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Asset Register</p>
          <div className="space-y-2">
            {assetList.map(a => (
              <div key={a.id} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                  <Monitor className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{a.name}</p>
                  <p className="text-[10px] text-gray-400">{a.id} · {a.assignee}</p>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${a.statusColor}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-52 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">By Category</p>
          <div className="space-y-3">
            {assetCategories.map(c => (
              <div key={c.label}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs text-gray-600 dark:text-gray-400">{c.label}</span>
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">{c.pct}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <div className={`h-full ${c.color} rounded-full`} style={{ width: `${c.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function HelpdeskContent() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {helpdeskStats.map(s => <StatCard key={s.label} {...s} />)}
      </div>
      <div className="flex-1 flex flex-col lg:flex-row gap-4 min-h-0">
        <div className="flex-1 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm overflow-auto">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">Active Tickets</p>
          <div className="space-y-2">
            {tickets.map(t => (
              <div key={t.id} className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-gray-50 dark:hover:bg-white/5 transition-colors">
                <span className="text-[10px] text-gray-400 font-mono mt-0.5 flex-shrink-0">{t.id}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-gray-800 dark:text-gray-200 truncate">{t.title}</p>
                  <p className="text-[10px] text-gray-400">{t.assignee} · {t.age} ago</p>
                </div>
                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${t.priorityColor}`}>{t.priority}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="w-full lg:w-52 bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
          <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Daily Volume</p>
          <p className="text-[10px] text-gray-400 mb-3">Last 12 days</p>
          <div className="flex items-end gap-1 h-28">
            {ticketBarData.map((h, i) => (
              <div key={i} className="flex-1 rounded-t bg-orange-400/80 hover:bg-orange-500 transition-colors"
                style={{ height: `${(h / 40) * 100}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function FoodContent() {
  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {foodStats.map(s => <StatCard key={s.label} {...s} />)}
      </div>
      <div className="flex-1 flex flex-col gap-3 min-h-0">
        <div className="bg-white dark:bg-gray-900/80 border border-gray-200 dark:border-white/8 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Today's Menu — Live Votes</p>
            <span className="text-xs text-gray-400">Closes at 12:00 PM</span>
          </div>
          <div className="space-y-3">
            {menuItems.map((item, i) => (
              <div key={item.name}>
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs font-medium text-gray-400 w-4">{i + 1}</span>
                  <span className="flex-1 text-sm font-medium text-gray-800 dark:text-gray-200">{item.name}</span>
                  <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-medium ${item.tagColor}`}>{item.tag}</span>
                  <span className="text-xs text-gray-500 dark:text-gray-400 w-12 text-right">{item.votes} votes</span>
                </div>
                <div className="ml-7 h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${item.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const contentMap: Record<string, ReactNode> = {
  hrms: <HRMSContent />,
  assets: <AssetsContent />,
  helpdesk: <HelpdeskContent />,
  food: <FoodContent />,
};

export default function DashboardPreviews() {
  const [activeDash, setActiveDash] = useState(dashboards[0].id);

  return (
    <SectionShell id="dashboard-previews" variant="muted" showGrid>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="order-1"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionBadge className="mb-3">Platform</SectionBadge>
            <h2 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
              Inside the Command Center
            </h2>
            <p className="mb-8 max-w-xl text-lg text-muted-foreground">
              Real interfaces. Real data. Every module purpose-built for speed and clarity.
            </p>

            <div className="flex flex-wrap gap-2">
              {dashboards.map((dash) => {
                const Icon = dash.icon;
                return (
                  <button
                    key={dash.id}
                    type="button"
                    onClick={() => setActiveDash(dash.id)}
                    className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all ${
                      activeDash === dash.id
                        ? "bg-primary text-primary-foreground shadow-md"
                        : "border border-border bg-card text-muted-foreground hover:bg-muted/60 dark:bg-card/60"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {dash.name}
                  </button>
                );
              })}
            </div>
          </motion.div>

          <div className="order-2 min-w-0">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-xl dark:bg-card/70 dark:shadow-2xl">
              <div className="flex h-11 shrink-0 items-center gap-3 border-b border-border bg-muted/30 px-4 dark:bg-muted/20">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400/70" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400/70" />
                  <div className="h-3 w-3 rounded-full bg-green-400/70" />
                </div>
                <div className="flex flex-1 justify-center">
                  <div className="flex h-6 w-56 items-center rounded border border-border bg-muted px-3 text-xs text-muted-foreground">
                    app.solidsuite.com/{activeDash}
                  </div>
                </div>
              </div>

              <div className="relative min-h-[460px] bg-muted/20 p-5 dark:bg-muted/10">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDash}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    {contentMap[activeDash]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
