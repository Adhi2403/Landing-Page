import { useEffect, useState } from "react";
import { motion } from "framer-motion";
// @ts-ignore-next-line
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { SectionShell } from "@/components/sections/SectionShell";
import { SectionBadge } from "@/components/ui/section-badge";
import { Button } from "@/components/ui/button";
import { cardReveal, cardHoverLift, fadeUp, premiumEase, staggerCards } from "@/lib/motion";
import type { ProductPageData } from "@/components/products/types";
import { cn } from "@/lib/utils";

type ProductPageProps = {
  product: ProductPageData;
};

const heroTintByProduct: Record<ProductPageData["slug"], string> = {
  hrms:
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(59,130,246,0.16)_0%,rgba(34,211,238,0.09)_35%,transparent_75%)]",
  "asset-management":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(168,85,247,0.16)_0%,rgba(244,114,182,0.09)_35%,transparent_75%)]",
  helpdesk:
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(249,115,22,0.16)_0%,rgba(251,191,36,0.09)_35%,transparent_75%)]",
  "vendor-management":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(16,185,129,0.16)_0%,rgba(20,184,166,0.09)_35%,transparent_75%)]",
  "license-store":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(244,63,94,0.16)_0%,rgba(236,72,153,0.09)_35%,transparent_75%)]",
  "meeting-room":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(139,92,246,0.16)_0%,rgba(99,102,241,0.09)_35%,transparent_75%)]",
  "seating-arrangement":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(234,179,8,0.16)_0%,rgba(251,146,60,0.09)_35%,transparent_75%)]",
  "visitor-management":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(20,184,166,0.16)_0%,rgba(34,211,238,0.09)_35%,transparent_75%)]",
  "food-voting":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(244,63,94,0.16)_0%,rgba(236,72,153,0.09)_35%,transparent_75%)]",
  "project-management":
    "bg-[radial-gradient(120%_120%_at_50%_0%,rgba(14,165,233,0.16)_0%,rgba(59,130,246,0.09)_35%,transparent_75%)]",
};

const heroCtaByProduct: Record<ProductPageData["slug"], string> = {
  hrms:
    "bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:via-blue-400 hover:to-cyan-400 shadow-[0_10px_26px_-14px_rgba(37,99,235,0.55)]",
  "asset-management":
    "bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 hover:from-purple-500 hover:via-purple-400 hover:to-pink-400 shadow-[0_10px_26px_-14px_rgba(147,51,234,0.55)]",
  helpdesk:
    "bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 hover:from-orange-500 hover:via-orange-400 hover:to-amber-400 shadow-[0_10px_26px_-14px_rgba(234,88,12,0.55)]",
  "vendor-management":
    "bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 hover:from-emerald-500 hover:via-emerald-400 hover:to-teal-400 shadow-[0_10px_26px_-14px_rgba(16,185,129,0.55)]",
  "license-store":
    "bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 hover:from-rose-500 hover:via-rose-400 hover:to-pink-400 shadow-[0_10px_26px_-14px_rgba(244,63,94,0.55)]",
  "meeting-room":
    "bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-500 hover:from-violet-500 hover:via-violet-400 hover:to-indigo-400 shadow-[0_10px_26px_-14px_rgba(139,92,246,0.55)]",
  "seating-arrangement":
    "bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 hover:from-yellow-400 hover:via-amber-400 hover:to-orange-400 shadow-[0_10px_26px_-14px_rgba(234,179,8,0.55)]",
  "visitor-management":
    "bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-500 hover:from-teal-500 hover:via-teal-400 hover:to-cyan-400 shadow-[0_10px_26px_-14px_rgba(20,184,166,0.55)]",
  "food-voting":
    "bg-gradient-to-r from-rose-600 via-rose-500 to-pink-500 hover:from-rose-500 hover:via-rose-400 hover:to-pink-400 shadow-[0_10px_26px_-14px_rgba(244,63,94,0.55)]",
  "project-management":
    "bg-gradient-to-r from-sky-600 via-sky-500 to-blue-500 hover:from-sky-500 hover:via-sky-400 hover:to-blue-400 shadow-[0_10px_26px_-14px_rgba(14,165,233,0.55)]",
};

const heroHeadlineByProduct: Record<ProductPageData["slug"], string> = {
  hrms: "bg-gradient-to-r from-blue-500 to-cyan-400",
  "asset-management": "bg-gradient-to-r from-purple-500 to-pink-400",
  helpdesk: "bg-gradient-to-r from-orange-500 to-amber-400",
  "vendor-management": "bg-gradient-to-r from-emerald-500 to-teal-500",
  "license-store": "bg-gradient-to-r from-rose-500 to-pink-500",
  "meeting-room": "bg-gradient-to-r from-violet-500 to-indigo-500",
  "seating-arrangement": "bg-gradient-to-r from-yellow-500 to-orange-400",
  "visitor-management": "bg-gradient-to-r from-teal-500 to-cyan-400",
  "food-voting": "bg-gradient-to-r from-rose-500 to-pink-400",
  "project-management": "bg-gradient-to-r from-sky-500 to-blue-500",
};

const secondaryCtaByProduct: Record<ProductPageData["slug"], string> = {
  hrms: "border-blue-300/70 text-blue-700 hover:bg-blue-50/60",
  "asset-management": "border-purple-300/70 text-purple-700 hover:bg-purple-50/60",
  helpdesk: "border-orange-300/70 text-orange-700 hover:bg-orange-50/60",
  "vendor-management": "border-emerald-300/70 text-emerald-700 hover:bg-emerald-50/60",
  "license-store": "border-rose-300/70 text-rose-700 hover:bg-rose-50/60",
  "meeting-room": "border-violet-300/70 text-violet-700 hover:bg-violet-50/60",
  "seating-arrangement": "border-yellow-300/70 text-yellow-700 hover:bg-yellow-50/60",
  "visitor-management": "border-teal-300/70 text-teal-700 hover:bg-teal-50/60",
  "food-voting": "border-rose-300/70 text-rose-700 hover:bg-rose-50/60",
  "project-management": "border-sky-300/70 text-sky-700 hover:bg-sky-50/60",
};

const heroBadgeByProduct: Record<ProductPageData["slug"], string> = {
  hrms: "text-blue-700 [&>span:nth-child(1)]:border-blue-500 [&>span:nth-child(2)]:border-blue-500",
  "asset-management":
    "text-purple-700 [&>span:nth-child(1)]:border-purple-500 [&>span:nth-child(2)]:border-purple-500",
  helpdesk:
    "text-orange-700 [&>span:nth-child(1)]:border-orange-500 [&>span:nth-child(2)]:border-orange-500",
  "vendor-management":
    "text-emerald-700 [&>span:nth-child(1)]:border-emerald-500 [&>span:nth-child(2)]:border-emerald-500",
  "license-store":
    "text-rose-700 [&>span:nth-child(1)]:border-rose-500 [&>span:nth-child(2)]:border-rose-500",
  "meeting-room":
    "text-violet-700 [&>span:nth-child(1)]:border-violet-500 [&>span:nth-child(2)]:border-violet-500",
  "seating-arrangement":
    "text-yellow-700 [&>span:nth-child(1)]:border-yellow-500 [&>span:nth-child(2)]:border-yellow-500",
  "visitor-management":
    "text-teal-700 [&>span:nth-child(1)]:border-teal-500 [&>span:nth-child(2)]:border-teal-500",
  "food-voting":
    "text-rose-700 [&>span:nth-child(1)]:border-rose-500 [&>span:nth-child(2)]:border-rose-500",
  "project-management":
    "text-sky-700 [&>span:nth-child(1)]:border-sky-500 [&>span:nth-child(2)]:border-sky-500",
};

const heroPreviewGlowByProduct: Record<ProductPageData["slug"], string> = {
  hrms: "bg-blue-300/16",
  "asset-management": "bg-purple-300/16",
  helpdesk: "bg-orange-300/16",
  "vendor-management": "bg-emerald-300/16",
  "license-store": "bg-rose-300/16",
  "meeting-room": "bg-violet-300/16",
  "seating-arrangement": "bg-yellow-300/16",
  "visitor-management": "bg-teal-300/16",
  "food-voting": "bg-rose-300/16",
  "project-management": "bg-sky-300/16",
};

const heroPreviewShadowByProduct: Record<ProductPageData["slug"], string> = {
  hrms: "shadow-[0_24px_64px_-40px_rgba(37,99,235,0.22)]",
  "asset-management": "shadow-[0_24px_64px_-40px_rgba(147,51,234,0.22)]",
  helpdesk: "shadow-[0_24px_64px_-40px_rgba(249,115,22,0.22)]",
  "vendor-management": "shadow-[0_24px_64px_-40px_rgba(16,185,129,0.22)]",
  "license-store": "shadow-[0_24px_64px_-40px_rgba(244,63,94,0.22)]",
  "meeting-room": "shadow-[0_24px_64px_-40px_rgba(139,92,246,0.22)]",
  "seating-arrangement": "shadow-[0_24px_64px_-40px_rgba(234,179,8,0.22)]",
  "visitor-management": "shadow-[0_24px_64px_-40px_rgba(20,184,166,0.22)]",
  "food-voting": "shadow-[0_24px_64px_-40px_rgba(244,63,94,0.22)]",
  "project-management": "shadow-[0_24px_64px_-40px_rgba(14,165,233,0.22)]",
};

const getWorkflowStepImage = (stepTitle: string, productName: string) => {
  const title = stepTitle.toLowerCase();
  let query = `${productName} software workflow`;

  if (title.includes("register") || title.includes("onboard") || title.includes("submit") || title.includes("capture")) {
    query = "visitor registration reception desk";
  } else if (title.includes("verify") || title.includes("approve") || title.includes("validate")) {
    query = "identity verification access control";
  } else if (title.includes("notify") || title.includes("route") || title.includes("assign")) {
    query = "team notification collaboration office";
  } else if (title.includes("track") || title.includes("monitor") || title.includes("status")) {
    query = "tracking dashboard logistics operations";
  } else if (title.includes("checkout") || title.includes("close") || title.includes("review")) {
    query = "checkout process customer service desk";
  }

  return `https://source.unsplash.com/1200x675/?${encodeURIComponent(query)}`;
};

export default function ProductPage({ product }: ProductPageProps) {
  const [activeWorkflowStep, setActiveWorkflowStep] = useState(() => Math.min(2, Math.max(0, product.workflow.length - 1)));
  const [workflowCycle, setWorkflowCycle] = useState(0);
  const [activeIntegrationStep, setActiveIntegrationStep] = useState(0);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [product.slug]);

  useEffect(() => {
    setActiveWorkflowStep(Math.min(2, Math.max(0, product.workflow.length - 1)));
    setWorkflowCycle(0);
  }, [product.slug, product.workflow.length]);

  useEffect(() => {
    setActiveIntegrationStep(0);
  }, [product.slug, product.integrations.length]);

  useEffect(() => {
    setActiveFeatureIdx(0);
  }, [product.slug, product.features.length]);

  useEffect(() => {
    if (product.workflow.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveWorkflowStep((prev) => {
        const next = (prev + 1) % product.workflow.length;
        if (next === 0) {
          setWorkflowCycle((c) => c + 1);
        }
        return next;
      });
    }, 3200);

    return () => window.clearInterval(timer);
  }, [product.workflow.length]);

  useEffect(() => {
    if (product.integrations.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIntegrationStep((prev) => {
        if (prev >= product.integrations.length - 1) return 0;
        return prev + 1;
      });
    }, 1700);

    return () => window.clearInterval(timer);
  }, [product.integrations.length]);

  useEffect(() => {
    if (product.features.length <= 1) return;

    const timer = window.setInterval(() => {
      setActiveFeatureIdx((prev) => (prev + 1) % product.features.length);
    }, 2600);

    return () => window.clearInterval(timer);
  }, [product.features.length]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <main className="pt-24">
        <SectionShell
          variant="elevated"
          showGrid
          className={`-mt-24 overflow-visible pt-20 pb-0 md:pt-24 md:pb-0 lg:pt-28 lg:pb-0 ${heroTintByProduct[product.slug]}`}
        >
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp(22, 0.85)}
              className="mx-auto max-w-5xl text-center"
            >
              <SectionBadge className={heroBadgeByProduct[product.slug]}>{product.name}</SectionBadge>
              <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                <span className={`${heroHeadlineByProduct[product.slug]} bg-clip-text text-transparent`}>
                  {product.headline}
                </span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {product.description}
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className={`${heroCtaByProduct[product.slug]} border-0 text-white`}>
                  <Link href="/#contact">
                    Book Demo
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className={`${secondaryCtaByProduct[product.slug]} border bg-white/70 shadow-none backdrop-blur-sm`}
                >
                  <Link href="/#dashboard-previews">Explore Platform</Link>
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.85, ease: premiumEase, delay: 0.1 }}
                className="relative mx-auto -mb-36 mt-14 max-w-7xl -translate-y-4 md:-mb-44 md:-translate-y-6"
              >
                <div
                  className={`pointer-events-none absolute inset-x-12 -bottom-10 h-24 rounded-full blur-3xl ${heroPreviewGlowByProduct[product.slug]}`}
                />
                <div
                  className={`relative overflow-hidden rounded-2xl border border-emerald-100/70 bg-white dark:border-white/10 dark:bg-slate-900 ${heroPreviewShadowByProduct[product.slug]}`}
                >
                  <div className="flex items-center justify-between border-b border-border/60 bg-emerald-50/60 px-4 py-2.5 dark:bg-slate-800/70">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                    </div>
                    <p className="text-xs font-medium text-muted-foreground">{product.name} workspace preview</p>
                  </div>

                  <div className="grid gap-4 p-4 md:grid-cols-[1.55fr_1fr] md:p-7">
                    <div className="overflow-hidden rounded-xl border border-border/70 bg-background">
                      <div className="grid grid-cols-6 gap-1 border-b border-border/70 bg-muted/40 p-2">
                        {Array.from({ length: 18 }).map((_, idx) => (
                          <span key={idx} className={`h-2.5 rounded ${idx % 5 === 0 ? "bg-primary/30" : "bg-muted-foreground/15"}`} />
                        ))}
                      </div>
                      <div className="space-y-3 p-4 md:space-y-3.5 md:p-6">
                        {Array.from({ length: 11 }).map((_, idx) => (
                          <div key={idx} className="grid grid-cols-6 gap-2.5">
                            <span className="col-span-2 h-3 rounded bg-muted-foreground/20" />
                            <span className="col-span-2 h-3 rounded bg-emerald-500/25" />
                            <span className="col-span-1 h-3 rounded bg-sky-500/25" />
                            <span className="col-span-1 h-3 rounded bg-violet-500/25" />
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="grid gap-4">
                      <div className="rounded-xl border border-border/70 bg-background p-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Operational Health</p>
                        <div className="mt-3 h-36 rounded-lg bg-gradient-to-tr from-emerald-500/30 via-cyan-500/20 to-violet-500/25" />
                      </div>
                      <div className="rounded-xl border border-border/70 bg-background p-4 md:py-5">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Live Metrics</p>
                        <div className="mt-4 flex items-end gap-2">
                          {[54, 82, 66, 92, 74].map((height, idx) => (
                            <span key={idx} className="w-full rounded-t-md bg-gradient-to-t from-indigo-500/55 to-cyan-400/45" style={{ height: `${height}px` }} />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </SectionShell>

        <SectionShell id="key-features" variant="muted" showGrid className="pt-48 md:pt-56 lg:pt-60">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp(20, 0.8)}
              className="mb-10"
            >
              <SectionBadge className="mb-4">Key Features</SectionBadge>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Capabilities built for {product.name}</h2>
            </motion.div>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: premiumEase }}
              className="relative overflow-hidden rounded-3xl border border-border/60 bg-background/80 px-5 py-10 shadow-sm dark:bg-card/40 md:px-8 md:py-12"
            >
              <div className="pointer-events-none absolute inset-x-8 bottom-0 h-56 rounded-t-full border border-border/30 bg-gradient-to-t from-primary/[0.06] via-primary/[0.03] to-transparent" />

              <div className="relative z-10 mx-auto max-w-3xl text-center">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">Step</p>
                <div className="mx-auto mt-2 inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-card px-3 text-sm font-semibold shadow-sm dark:bg-card/70">
                  {(activeFeatureIdx + 1).toString().padStart(2, "0")}
                </div>

                <motion.div
                  key={product.features[activeFeatureIdx]?.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="mt-8"
                >
                  <h3 className="text-2xl font-semibold text-foreground md:text-3xl">{product.features[activeFeatureIdx]?.title}</h3>
                  <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                    {product.features[activeFeatureIdx]?.description}
                  </p>
                </motion.div>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
                  {product.features.map((feature, idx) => (
                    <button
                      key={feature.title}
                      type="button"
                      onClick={() => setActiveFeatureIdx(idx)}
                      className={cn(
                        "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                        idx === activeFeatureIdx
                          ? "border-primary/50 bg-primary/10 text-primary"
                          : "border-border bg-card text-muted-foreground hover:bg-muted"
                      )}
                    >
                      {feature.title}
                    </button>
                  ))}
                </div>

                <p className="mt-5 text-xs text-muted-foreground">
                  {(activeFeatureIdx + 1).toString().padStart(2, "0")}/{product.features.length.toString().padStart(2, "0")}
                </p>
              </div>

              {product.features.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveFeatureIdx((prev) => (prev === 0 ? product.features.length - 1 : prev - 1))
                    }
                    className="absolute left-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-border bg-card/90 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:text-foreground md:inline-flex"
                    aria-label="Previous feature"
                  >
                    {(activeFeatureIdx === 0 ? product.features.length : activeFeatureIdx).toString().padStart(2, "0")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveFeatureIdx((prev) => (prev + 1) % product.features.length)}
                    className="absolute right-4 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-xl border border-border bg-card/90 text-sm font-semibold text-muted-foreground shadow-sm backdrop-blur-sm transition-colors hover:text-foreground md:inline-flex"
                    aria-label="Next feature"
                  >
                    {((activeFeatureIdx + 2) > product.features.length ? 1 : activeFeatureIdx + 2).toString().padStart(2, "0")}
                  </button>
                </>
              )}
            </motion.section>
          </div>
        </SectionShell>

        <SectionShell id="workflow" variant="default" showGrid>
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp(20, 0.8)}
              className="mb-8"
            >
              <SectionBadge className="mb-4">Workflow</SectionBadge>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How {product.name} works</h2>
              <p className="mt-3 text-muted-foreground">From setup to outcomes in a clear operational flow.</p>
            </motion.div>

            <motion.section
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, ease: premiumEase }}
              className="overflow-hidden bg-transparent text-foreground"
            >
              <div>
                {product.workflow.map((step, idx) => {
                  const isActive = activeWorkflowStep === idx;
                  return (
                    <motion.div
                      key={step.title}
                      variants={cardReveal}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.1 }}
                      className={`w-full text-left ${idx < product.workflow.length - 1 ? "border-b border-border" : ""}`}
                    >
                      <div className="grid items-start gap-4 px-6 py-5 md:grid-cols-[24px_110px_1fr] md:px-10">
                        <div className="relative hidden h-full min-h-8 md:block">
                          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-border" />
                          {isActive ? (
                            <motion.div
                              key={`active-${workflowCycle}-${idx}`}
                              className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-primary"
                              initial={{ height: "0%", opacity: 1 }}
                              animate={{ height: "100%", opacity: 1 }}
                              transition={{ duration: 3, ease: "linear" }}
                            />
                          ) : (
                            <motion.div
                              key={`idle-${workflowCycle}-${idx}`}
                              className="absolute left-1/2 top-0 w-px -translate-x-1/2 bg-primary"
                              initial={false}
                              animate={{
                                height: idx < activeWorkflowStep ? "100%" : "0%",
                                opacity: idx < activeWorkflowStep ? 1 : 0.5,
                              }}
                              transition={{ duration: 0.35, ease: "linear" }}
                            />
                          )}
                          <motion.span
                            className="absolute left-1/2 top-1.5 h-2.5 w-2.5 -translate-x-1/2 rounded-full border border-primary bg-background"
                            animate={{ scale: isActive ? [1, 1.15, 1] : 1 }}
                            transition={{ duration: 1.2, repeat: isActive ? Infinity : 0, ease: "easeInOut" }}
                          />
                        </div>
                        <div className="flex items-center gap-3 pt-0.5 text-muted-foreground">
                          <span className="h-px w-6 bg-border md:hidden" />
                          <span className={`text-base transition-colors ${isActive ? "text-primary" : "text-muted-foreground"}`}>Step {idx + 1}</span>
                        </div>
                        <div>
                          <h3 className={`text-base font-semibold uppercase leading-tight transition-colors ${isActive ? "text-primary" : "text-foreground"}`}>
                            {step.title}
                          </h3>
                          <p className="mt-1.5 text-sm text-muted-foreground">{step.description}</p>
                          {isActive ? (
                            <div className="mt-4 overflow-hidden rounded-xl border border-border bg-muted/30">
                              <img
                                src={getWorkflowStepImage(step.title, product.name)}
                                alt={`${step.title} workflow visual`}
                                className="h-40 w-full object-cover"
                                loading="lazy"
                              />
                            </div>
                          ) : null}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.section>
          </div>
        </SectionShell>

        <SectionShell id="ecosystem-integration" variant="muted" showGrid>
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp(20, 0.8)}
            >
              <div>
                <SectionBadge className="mb-4">Ecosystem Integration</SectionBadge>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{product.name} connects across Solidsuite</h2>
                <p className="mt-3 text-muted-foreground">
                  This module does not work in isolation. It shares context with connected systems to keep workflows continuous.
                </p>
              </div>

              <div className="relative mt-10">
                <div className="absolute left-0 right-0 top-2 z-0 hidden h-0.5 bg-border lg:block" />

                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={staggerCards(0.08, 0.05)}
                  className={`grid grid-cols-1 gap-5 ${
                    product.integrations.length >= 4
                      ? "lg:grid-cols-4"
                      : product.integrations.length === 3
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-2"
                  }`}
                >
                  {product.integrations.map((item, idx) => {
                    const isVisible = idx <= activeIntegrationStep;
                    const isCurrent = idx === activeIntegrationStep;
                    return (
                      <div key={item.module} className="relative z-10 flex flex-col items-center lg:items-stretch">
                        {idx > 0 && (
                          <div className="my-2 flex justify-center lg:hidden">
                            <ArrowRight className="h-4 w-4 rotate-90 text-border" />
                          </div>
                        )}

                        <div className="relative z-10 mb-4 hidden justify-center lg:flex">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={isVisible ? { scale: 1 } : { scale: 0 }}
                            transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.1 }}
                            className={`flex h-5 w-5 items-center justify-center rounded-full border-2 ${
                              isVisible ? "border-primary bg-card" : "border-border bg-muted"
                            }`}
                          >
                            {isVisible && <CheckCircle2 className="h-3 w-3 text-primary" />}
                          </motion.div>
                        </div>

                        <motion.div
                          variants={cardReveal}
                          initial={{ opacity: 0, y: 12 }}
                          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 6 }}
                          transition={{ duration: 0.4, delay: idx * 0.05 }}
                          className={`flex-1 rounded-2xl border p-5 transition-all duration-300 ${
                            isVisible
                              ? `border-border bg-card shadow-sm dark:bg-card/80 dark:shadow-none ${isCurrent ? "ring-2 ring-primary/25" : ""}`
                              : "border-border/50 bg-muted/30"
                          }`}
                        >
                          <div className="mb-1 text-[10px] font-bold uppercase tracking-widest text-primary">Connected Module</div>
                          <p className="text-base font-semibold leading-snug text-foreground">{item.module}</p>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                        </motion.div>
                      </div>
                    );
                  })}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </SectionShell>

        <SectionShell id="benefits" variant="default" showGrid>
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <div className="grid items-start gap-10 lg:grid-cols-2">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={fadeUp(20, 0.8)}
              >
                <SectionBadge className="mb-4">Benefits</SectionBadge>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Outcomes teams can measure</h2>
              </motion.div>

              <motion.ul
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                variants={staggerCards(0.08, 0.05)}
                className="space-y-4"
              >
                {product.benefits.map((benefit) => (
                  <motion.li
                    key={benefit}
                    variants={cardReveal}
                    className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 text-sm dark:bg-card/70"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                    <span className="text-foreground/90">{benefit}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </div>
        </SectionShell>

        <SectionShell id="get-started" variant="elevated" showGrid className="border-b-0">
          <div className="container mx-auto px-6 md:px-12 lg:px-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: premiumEase }}
              className="mx-auto max-w-3xl rounded-3xl border border-border bg-card p-8 text-center dark:bg-card/75 md:p-10"
            >
              <SectionBadge className="mb-4">Get Started</SectionBadge>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{product.finalCta}</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
                See how {product.name} fits your workflow with a personalized walkthrough from our team.
              </p>
              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Button asChild className="bg-[#17479E] text-white hover:bg-[#1F5BC7] dark:bg-white dark:text-[#17479E]">
                  <Link href="/#contact">Book a Demo</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/#products">View all products</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </SectionShell>
      </main>

      <Footer />
    </div>
  );
}
