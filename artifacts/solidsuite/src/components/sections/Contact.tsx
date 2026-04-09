import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Headphones } from "lucide-react";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const perks = [
  { icon: Shield, label: "Enterprise-grade security" },
  { icon: Zap, label: "Setup in days, not months" },
  { icon: Headphones, label: "24/7 dedicated support" },
];

const companySizes = [
  "1-50 employees",
  "51-200 employees",
  "201-500 employees",
  "501-1000 employees",
  "1000+ employees",
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <SectionShell id="contact" variant="muted" showGrid className="border-b-0">
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-16 lg:grid-cols-2"
        >
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          >
            <SectionBadge className="mb-4">Get started</SectionBadge>
            <h2 className="mb-5 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl">
              Run your entire workplace from one platform.
            </h2>
            <p className="mb-6 max-w-md text-base leading-relaxed text-muted-foreground">
              Join forward-thinking enterprises that replaced fragmented tools with Solidsuite. Book a demo and see how
              one connected system ends chaos and puts your whole operation in command.
            </p>

            <ul className="space-y-5">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <li key={perk.label} className="flex items-center gap-4">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-muted text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="text-base font-medium text-foreground">{perk.label}</span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <div className="rounded-2xl border border-border bg-card p-8 shadow-lg ring-1 ring-black/[0.04] dark:bg-card/80 dark:shadow-xl dark:ring-white/5">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="mb-2 text-xl font-semibold text-foreground">Request received</h3>
                  <p className="text-sm text-muted-foreground">Our team will reach out within one business day.</p>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="first-name">First name</Label>
                      <Input id="first-name" placeholder="John" required className="h-11 bg-background" />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="last-name">Last name</Label>
                      <Input id="last-name" placeholder="Doe" required className="h-11 bg-background" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="email">Work email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="h-11 bg-background"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="company-size">Company size</Label>
                    <div className="relative">
                      <select
                        id="company-size"
                        defaultValue="1-50 employees"
                        className="h-11 w-full cursor-pointer appearance-none rounded-md border border-input bg-background px-3 pr-8 text-sm text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        {companySizes.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                        <svg className="h-4 w-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    className="h-11 w-full bg-[#17479E] text-base font-semibold text-white hover:bg-[#1F5BC7]
                      border-0 dark:border-0 dark:bg-white dark:text-[#17479E] dark:hover:bg-white/90"
                  >
                    Request demo
                  </Button>

                  <p className="text-center text-xs leading-relaxed text-muted-foreground">
                    By submitting, you agree to our{" "}
                    <span className="cursor-pointer underline underline-offset-2 transition-colors hover:text-foreground">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="cursor-pointer underline underline-offset-2 transition-colors hover:text-foreground">
                      Privacy Policy
                    </span>
                    .
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionShell>
  );
}
