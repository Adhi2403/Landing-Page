import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Zap, Headphones } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const perks = [
  {
    icon: Shield,
    label: "Enterprise-grade security",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/30",
  },
  {
    icon: Zap,
    label: "Setup in days, not months",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/30",
  },
  {
    icon: Headphones,
    label: "24/7 dedicated support",
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/30",
  },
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
    <section
      id="contact"
      className="py-28 bg-[#f4f5f7] dark:bg-[#080b14]"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-[1.1] mb-5
              text-gray-900 dark:text-white">
              Ready to Transform<br />Your Workplace?
            </h2>
            <p className="text-base text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-sm">
              Join hundreds of forward-thinking enterprises managing their operations on Solidsuite.
            </p>

            <ul className="space-y-5">
              {perks.map((perk) => {
                const Icon = perk.icon;
                return (
                  <li key={perk.label} className="flex items-center gap-4">
                    <span className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${perk.bg}`}>
                      <Icon className={`w-5 h-5 ${perk.color}`} />
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 font-medium text-base">
                      {perk.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* RIGHT: Form card */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          >
            <div className="bg-white dark:bg-gray-900/80 dark:backdrop-blur-xl
              border border-gray-200 dark:border-white/10
              rounded-2xl shadow-[0_4px_32px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_32px_rgba(0,0,0,0.4)]
              p-8">

              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-14 h-14 rounded-full bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-7 h-7 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Request Received</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Our team will reach out within one business day.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  {/* First + Last Name */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="first-name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        First Name
                      </Label>
                      <Input
                        id="first-name"
                        placeholder="John"
                        required
                        className="h-11 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-white/10
                          text-gray-900 dark:text-white placeholder:text-gray-400
                          focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="last-name" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        Last Name
                      </Label>
                      <Input
                        id="last-name"
                        placeholder="Doe"
                        required
                        className="h-11 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-white/10
                          text-gray-900 dark:text-white placeholder:text-gray-400
                          focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                      />
                    </div>
                  </div>

                  {/* Work Email */}
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Work Email
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@company.com"
                      required
                      className="h-11 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-white/10
                        text-gray-900 dark:text-white placeholder:text-gray-400
                        focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                    />
                  </div>

                  {/* Company Size */}
                  <div className="space-y-1.5">
                    <Label htmlFor="company-size" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                      Company Size
                    </Label>
                    <div className="relative">
                      <select
                        id="company-size"
                        defaultValue="1-50 employees"
                        className="w-full h-11 rounded-md border border-gray-200 dark:border-white/10
                          bg-gray-50 dark:bg-gray-800
                          text-gray-900 dark:text-white text-sm
                          px-3 pr-8 appearance-none cursor-pointer outline-none
                          focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-all"
                      >
                        {companySizes.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
                        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <Button
                    type="submit"
                    className="w-full h-11 text-base font-semibold rounded-lg
                      bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500
                      text-white shadow-md shadow-blue-500/20
                      hover:shadow-blue-500/30 hover:scale-[1.01] transition-all"
                  >
                    Request Demo
                  </Button>

                  <p className="text-xs text-center text-gray-400 dark:text-gray-500 leading-relaxed">
                    By submitting this form, you agree to our{" "}
                    <span className="underline underline-offset-2 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                      Terms of Service
                    </span>{" "}
                    and{" "}
                    <span className="underline underline-offset-2 cursor-pointer hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                      Privacy Policy
                    </span>.
                  </p>
                </form>
              )}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
