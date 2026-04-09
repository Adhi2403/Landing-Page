import { motion } from "framer-motion";
import { Eye, Lock, ShieldCheck, BadgeCheck } from "lucide-react";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";

const complianceItems = [
  {
    title: "ISO 27001",
    description: "Certified information security management system.",
    icon: ShieldCheck,
  },
  {
    title: "GDPR Compliant",
    description: "Full compliance with EU data protection regulations.",
    icon: Lock,
  },
  {
    title: "SOC 2 Type II",
    description: "Independently audited security and availability controls.",
    icon: BadgeCheck,
  },
  {
    title: "99.9% Uptime",
    description: "Enterprise-grade SLA with 24/7 monitoring and support.",
    icon: Eye,
  },
];

export default function SecurityCompliance() {
  return (
    <SectionShell id="security" variant="muted" showGrid>
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-md dark:bg-card/50 dark:shadow-lg">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,hsl(var(--primary)/0.12),transparent_40%),radial-gradient(circle_at_80%_80%,hsl(var(--accent)/0.1),transparent_38%)]" />
              <div className="relative flex min-h-[280px] items-center justify-center rounded-2xl border border-border/80 bg-muted/30 backdrop-blur-sm dark:bg-muted/20">
                <div className="rounded-3xl border border-primary/20 bg-primary/10 p-8 dark:border-primary/30 dark:bg-primary/15">
                  <ShieldCheck className="h-24 w-24 text-primary" />
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionBadge>Security & Compliance</SectionBadge>
            <h2 className="mt-6 text-4xl font-bold leading-tight text-foreground md:text-5xl">
              Enterprise-Grade Security
              <br />
              You Can Trust
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Solidpro Suite is built with security at its core. Every layer of our platform is designed to protect your
              most sensitive enterprise data with robust encryption, strict access controls, and continuous monitoring.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {complianceItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card p-3 shadow-sm dark:bg-card/60 dark:shadow-none"
                  >
                    <div className="mt-0.5 rounded-lg bg-primary/10 p-2 text-primary">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </SectionShell>
  );
}
