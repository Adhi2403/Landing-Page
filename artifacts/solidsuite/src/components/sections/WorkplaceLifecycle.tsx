import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { SectionBadge } from "@/components/ui/section-badge";
import { SectionShell } from "@/components/sections/SectionShell";

export default function WorkplaceLifecycle() {
  return (
    <SectionShell id="about" variant="default" showGrid>
      <motion.div
        className="container relative z-10 mx-auto px-6 md:px-12"
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div variants={fadeUp(26, 0.8)}>
            <SectionBadge>What is Solidpro Suite?</SectionBadge>
            <h2 className="mt-6 text-4xl font-bold leading-tight text-foreground md:text-5xl">
              One Platform.
              <br />
              Every Enterprise Need.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Solidpro Suite is a fully integrated ERP ecosystem designed for modern enterprises. From human resources to
              financial management, project delivery to operational intelligence, every module is built to work in
              harmony, eliminating silos and accelerating decision-making.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground/90">
              Built on a modular, API-first architecture, Solidpro adapts to your organization&apos;s scale and
              complexity — whether you&apos;re managing 50 employees or 50,000.
            </p>

            <div className="mt-10 grid max-w-md grid-cols-3 gap-6">
              <div>
                <p className="text-3xl font-bold text-foreground">99.9%</p>
                <p className="mt-1 text-sm text-muted-foreground">Uptime SLA</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">1,200+</p>
                <p className="mt-1 text-sm text-muted-foreground">Enterprise Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-foreground">350+</p>
                <p className="mt-1 text-sm text-muted-foreground">Integrations</p>
              </div>
            </div>
          </motion.div>

          <motion.div className="relative" variants={fadeUp(26, 0.8)}>
            <motion.div
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-md transition-shadow duration-300 hover:shadow-lg dark:bg-card/60 dark:shadow-none dark:hover:shadow-md"
              whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
            >
              <img
                src="/platform-visual.png"
                alt="Enterprise analytics dashboard on office screens"
                className="h-[360px] w-full object-cover xl:h-[440px]"
                loading="lazy"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </SectionShell>
  );
}
