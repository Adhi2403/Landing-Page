import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Users, Package, UserCheck, Utensils, Headphones, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const modules = [
  {
    id: "hrms",
    label: "HRMS",
    sub: "People Management",
    icon: Users,
    color: "text-blue-500",
    bg: "bg-blue-50 dark:bg-blue-900/30",
    x: "10%",
    y: "4%",
    rotate: -3,
    parallaxFactor: { x: -18, y: -14 },
  },
  {
    id: "assets",
    label: "Assets",
    sub: "Equipment Tracking",
    icon: Package,
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-900/30",
    x: "48%",
    y: "0%",
    rotate: 2,
    parallaxFactor: { x: 14, y: -20 },
  },
  {
    id: "visitor",
    label: "Visitor",
    sub: "Secure Check-in",
    icon: UserCheck,
    color: "text-teal-500",
    bg: "bg-teal-50 dark:bg-teal-900/30",
    x: "28%",
    y: "36%",
    rotate: -1,
    parallaxFactor: { x: -10, y: 10 },
  },
  {
    id: "food",
    label: "Food",
    sub: "Team Ordering",
    icon: Utensils,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-900/30",
    x: "4%",
    y: "62%",
    rotate: 2,
    parallaxFactor: { x: -22, y: 16 },
  },
  {
    id: "helpdesk",
    label: "Helpdesk",
    sub: "Unified Support",
    icon: Headphones,
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/30",
    x: "46%",
    y: "58%",
    rotate: -2,
    parallaxFactor: { x: 18, y: 20 },
  },
];

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) - 0.5,
        y: (e.clientY / window.innerHeight) - 0.5,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-[100dvh] flex items-center overflow-hidden pt-16
      bg-gradient-to-br from-[#eef0ff] via-[#f0eeff] to-[#e8eeff]
      dark:from-[#0B0F1A] dark:via-[#0d1220] dark:to-[#0B0F1A]">

      {/* Subtle background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[20%] w-[600px] h-[600px] rounded-full
          bg-[#c7caff]/40 dark:bg-blue-900/20 blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] rounded-full
          bg-[#d4c7ff]/40 dark:bg-purple-900/20 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100dvh-4rem)]">

          {/* LEFT: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center py-20 lg:py-0"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-7 w-fit"
            >
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
                bg-white/70 dark:bg-white/10 border border-white/80 dark:border-white/10
                backdrop-blur-sm text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm">
                <Zap className="w-3.5 h-3.5 text-blue-500" />
                Powered by Solidpro
              </span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-[64px] xl:text-7xl font-bold tracking-tight leading-[1.08] mb-6
                text-gray-900 dark:text-white"
            >
              One Suite.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600
                dark:from-blue-400 dark:to-purple-400">
                Total Workplace
              </span>
              <br />
              Control.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10 max-w-md"
            >
              Manage people, assets, operations, and workflows — all in one unified platform designed for the modern enterprise.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-start gap-3"
            >
              <Button
                size="lg"
                className="rounded-full px-7 h-12 text-base font-semibold bg-blue-600 hover:bg-blue-700
                  dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-lg shadow-blue-500/25
                  hover:shadow-blue-500/40 hover:scale-[1.02] transition-all group"
              >
                Book a Demo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-7 h-12 text-base font-semibold
                  bg-white/60 dark:bg-white/5 border-gray-200 dark:border-white/15
                  text-gray-800 dark:text-gray-200 hover:bg-white dark:hover:bg-white/10
                  backdrop-blur-sm hover:scale-[1.02] transition-all"
              >
                Explore Products
              </Button>
            </motion.div>
          </motion.div>

          {/* RIGHT: Floating module cards */}
          <div className="relative h-[480px] lg:h-[600px] hidden md:block">
            {modules.map((mod, i) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.id}
                  className="absolute"
                  style={{ left: mod.x, top: mod.y, rotate: mod.rotate }}
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    x: mousePos.x * mod.parallaxFactor.x,
                  }}
                  transition={{
                    opacity: { duration: 0.6, delay: 0.3 + i * 0.1 },
                    scale: { duration: 0.6, delay: 0.3 + i * 0.1 },
                    y: { duration: 0.6, delay: 0.3 + i * 0.1 },
                    x: { type: "spring", stiffness: 90, damping: 28 },
                  }}
                >
                  <div className="flex items-center gap-3 px-4 py-3 rounded-2xl
                    bg-white/90 dark:bg-gray-900/80
                    border border-white dark:border-white/10
                    shadow-[0_4px_24px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.4)]
                    backdrop-blur-sm w-52 select-none">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${mod.bg}`}>
                      <Icon className={`w-5 h-5 ${mod.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white leading-none mb-0.5">
                        {mod.label}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 leading-none">
                        {mod.sub}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Subtle connector lines (decorative) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-10 dark:opacity-20" aria-hidden="true">
              <line x1="20%" y1="12%" x2="52%" y2="8%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-gray-400" />
              <line x1="52%" y1="8%" x2="34%" y2="44%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-gray-400" />
              <line x1="34%" y1="44%" x2="10%" y2="70%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-gray-400" />
              <line x1="34%" y1="44%" x2="52%" y2="66%" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-gray-400" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
