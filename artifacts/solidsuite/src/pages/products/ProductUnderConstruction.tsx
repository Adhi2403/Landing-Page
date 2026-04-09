import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Construction, CalendarDays } from "lucide-react";
import { Link } from "wouter";

type ProductUnderConstructionProps = {
  title: string;
};

export default function ProductUnderConstruction({ title }: ProductUnderConstructionProps) {
  const countdown = [
    { value: "03", label: "Days" },
    { value: "17", label: "Hours" },
    { value: "32", label: "Minutes" },
    { value: "15", label: "Seconds" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pt-32 pb-16">
        <section className="container mx-auto px-6 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-6xl rounded-[2rem] border border-border bg-card p-6 shadow-[0_28px_80px_rgba(15,23,42,0.12)] dark:bg-card/85 dark:shadow-[0_28px_80px_rgba(0,0,0,0.42)] md:p-10"
          >
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr]">
              <div className="relative flex min-h-[300px] items-center justify-center rounded-2xl bg-gradient-to-br from-primary/10 via-accent/10 to-muted/30 dark:from-primary/15 dark:via-accent/10 dark:to-muted/30">
                <div className="relative flex flex-col items-center gap-4">
                  <div className="flex h-28 w-28 items-center justify-center rounded-3xl border border-border bg-card shadow-md dark:bg-card/85">
                    <Construction className="h-14 w-14 text-primary" />
                  </div>
                  <div className="h-3 w-40 rounded-full bg-muted" />
                </div>
              </div>

              <div>
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {title}
                </p>
                <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-6xl">
                  Under construction
                </h1>
                <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                  Our website is under construction, but we are getting this product ready for launch. Subscribe to be
                  the first to know when it goes live.
                </p>

                <form
                  className="mt-8 flex w-full max-w-md items-center gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                  }}
                >
                  <Input
                    type="email"
                    placeholder="Your email"
                    className="h-11 rounded-full border-border bg-background"
                  />
                  <Button type="submit" className="h-11 rounded-full px-6">
                    Subscribe
                  </Button>
                </form>

                <div className="mt-5">
                  <Button asChild variant="outline" className="rounded-full">
                    <Link href="/#products">Back to products</Link>
                  </Button>
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-border bg-muted/40 p-6">
              <p className="text-center text-xs font-semibold tracking-[0.2em] text-muted-foreground">WE ARE LIVE IN</p>
              <div className="mt-5 grid grid-cols-2 gap-4 text-center md:grid-cols-4">
                {countdown.map((item, idx) => (
                  <div key={item.label} className="relative">
                    {idx > 0 && (
                      <span className="absolute -left-2 top-2 hidden text-xl font-bold text-muted-foreground/70 md:block">:</span>
                    )}
                    <p className="text-4xl font-extrabold text-foreground">{item.value}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
