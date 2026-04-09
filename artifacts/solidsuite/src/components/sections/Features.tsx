import { motion } from "framer-motion";
import { LayoutDashboard, Zap, Blocks, Lock, Workflow, Server } from "lucide-react";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";
import { cardReveal, staggerCards } from "@/lib/motion";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Unified Dashboard",
    description:
      "See your entire organization at a glance. Cross-module reporting means HR data, IT assets, and facility requests live in one coherent view.",
    icon: LayoutDashboard,
    accent: "text-primary",
    iconBg: "bg-primary/10",
    iconBorder: "border-primary/20",
  },
  {
    title: "Real-time Insights",
    description:
      "Stop waiting for end-of-month reports. Get live data on employee sentiment, asset depreciation, and ticket resolution times.",
    icon: Zap,
    accent: "text-chart-4",
    iconBg: "bg-chart-4/10",
    iconBorder: "border-chart-4/20",
  },
  {
    title: "Modular Architecture",
    description:
      "Start with what you need, turn on more modules as you grow. Everything is pre-integrated and shares the same foundational data.",
    icon: Blocks,
    accent: "text-chart-2",
    iconBg: "bg-chart-2/10",
    iconBorder: "border-chart-2/20",
  },
  {
    title: "Role-based Access",
    description:
      "Enterprise-grade permissions. Give your CTO god-mode, HR admins their slice, and employees a focused portal with zero noise.",
    icon: Lock,
    accent: "text-accent",
    iconBg: "bg-accent/10",
    iconBorder: "border-accent/20",
  },
  {
    title: "Automation & Workflows",
    description:
      "When HR marks a new hire, IT automatically gets a ticket to provision a laptop, and facilities allocates a desk. True cross-department automation.",
    icon: Workflow,
    accent: "text-chart-5",
    iconBg: "bg-chart-5/10",
    iconBorder: "border-chart-5/20",
  },
  {
    title: "Scalable Infrastructure",
    description:
      "Built on a resilient microservices architecture. Whether you have 50 employees or 50,000, Solidsuite never breaks a sweat.",
    icon: Server,
    accent: "text-chart-3",
    iconBg: "bg-chart-3/10",
    iconBorder: "border-chart-3/20",
  },
];

export default function Features() {
  return (
    <SectionShell id="features" variant="elevated" showGrid>
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          className="mx-auto mb-14 max-w-3xl text-center md:mb-20"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionBadge className="mb-3">Features</SectionBadge>
          <h3 className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-5xl">
            Designed for scale. Built for speed.
          </h3>
          <p className="text-lg text-muted-foreground">
            Every detail considered. Solidsuite replaces your fragmented tools with a singular, high-performance platform.
          </p>
        </motion.div>

        <motion.div
          className="grid gap-6 sm:grid-cols-2 lg:gap-8"
          variants={staggerCards(0.08, 0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
        >
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={cardReveal}
                whileHover={{ y: -6, scale: 1.02, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
                className={cn(
                  "flex flex-col rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-sm",
                  "dark:border-border/80 dark:bg-card/60 dark:shadow-none",
                  "transition-shadow duration-300 hover:shadow-lg dark:hover:shadow-lg"
                )}
              >
                <div
                  className={cn(
                    "mb-5 flex h-12 w-12 items-center justify-center rounded-xl border",
                    feature.iconBg,
                    feature.accent,
                    feature.iconBorder
                  )}
                >
                  <Icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h4 className="mb-3 text-xl font-bold text-foreground md:text-2xl">{feature.title}</h4>
                <p className="flex-1 text-base leading-relaxed text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionShell>
  );
}
