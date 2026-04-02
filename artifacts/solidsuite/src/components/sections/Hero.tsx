import { useState, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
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
    glow: "rgba(59,130,246,0.35)",
    x: "8%",
    y: "4%",
    rotate: -3,
    floatY: [0, -10, 0],
    floatDuration: 3.8,
    floatDelay: 0,
    parallax: { x: -18, y: -14 },
  },
  {
    id: "assets",
    label: "Assets",
    sub: "Equipment Tracking",
    icon: Package,
    color: "text-purple-500",
    bg: "bg-purple-50 dark:bg-purple-900/30",
    glow: "rgba(168,85,247,0.35)",
    x: "50%",
    y: "0%",
    rotate: 2,
    floatY: [0, -8, 2, 0],
    floatDuration: 4.5,
    floatDelay: 0.8,
    parallax: { x: 14, y: -20 },
  },
  {
    id: "visitor",
    label: "Visitor",
    sub: "Secure Check-in",
    icon: UserCheck,
    color: "text-teal-500",
    bg: "bg-teal-50 dark:bg-teal-900/30",
    glow: "rgba(20,184,166,0.35)",
    x: "28%",
    y: "38%",
    rotate: -1,
    floatY: [0, -6, 0],
    floatDuration: 3.2,
    floatDelay: 1.4,
    parallax: { x: -10, y: 10 },
  },
  {
    id: "food",
    label: "Food",
    sub: "Team Ordering",
    icon: Utensils,
    color: "text-orange-500",
    bg: "bg-orange-50 dark:bg-orange-900/30",
    glow: "rgba(249,115,22,0.35)",
    x: "4%",
    y: "64%",
    rotate: 2,
    floatY: [0, -12, 0],
    floatDuration: 5.1,
    floatDelay: 0.4,
    parallax: { x: -22, y: 16 },
  },
  {
    id: "helpdesk",
    label: "Helpdesk",
    sub: "Unified Support",
    icon: Headphones,
    color: "text-green-500",
    bg: "bg-green-50 dark:bg-green-900/30",
    glow: "rgba(34,197,94,0.35)",
    x: "50%",
    y: "60%",
    rotate: -2,
    floatY: [0, -9, 1, 0],
    floatDuration: 4.2,
    floatDelay: 1.8,
    parallax: { x: 18, y: 20 },
  },
];

function ModuleCard({ mod, mousePos }: { mod: typeof modules[0]; mousePos: { x: number; y: number } }) {
  const Icon = mod.icon;
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(() => setClicked(false), 600);
  };

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{ left: mod.x, top: mod.y }}
      initial={{ opacity: 0, scale: 0.7, y: 30, rotate: mod.rotate }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: mod.rotate,
        x: mousePos.x * mod.parallax.x,
        y: [0, ...mod.floatY.map(v => v + mousePos.y * mod.parallax.y)],
      }}
      transition={{
        opacity: { duration: 0.5, delay: 0.5 + modules.indexOf(mod) * 0.12 },
        scale: { duration: 0.5, delay: 0.5 + modules.indexOf(mod) * 0.12, type: "spring", stiffness: 200 },
        x: { type: "spring", stiffness: 80, damping: 24 },
        y: {
          duration: mod.floatDuration,
          delay: mod.floatDelay,
          repeat: Infinity,
          ease: "easeInOut",
          repeatType: "mirror",
        },
      }}
      whileHover={{
        scale: 1.08,
        rotate: 0,
        zIndex: 20,
        boxShadow: `0 12px 40px ${mod.glow}`,
      }}
      whileTap={{ scale: 0.96 }}
      onClick={handleClick}
    >
      {/* Glow ring on click */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            className="absolute inset-0 rounded-2xl pointer-events-none"
            initial={{ opacity: 0.9, scale: 1 }}
            animate={{ opacity: 0, scale: 1.6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            style={{ boxShadow: `0 0 0 3px ${mod.glow}`, borderRadius: 16 }}
          />
        )}
      </AnimatePresence>

      <div
        className="flex items-center gap-3 px-4 py-3 rounded-2xl select-none
          bg-white/92 dark:bg-gray-900/85
          border border-white dark:border-white/12
          shadow-[0_4px_20px_rgba(0,0,0,0.08)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.45)]
          backdrop-blur-sm w-52 transition-shadow duration-300"
        style={{ rotate: `${mod.rotate}deg` }}
      >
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

        {/* Active dot pulse */}
        <div className="ml-auto">
          <motion.div
            className={`w-2 h-2 rounded-full ${mod.color.replace("text-", "bg-")}`}
            animate={{ opacity: [1, 0.3, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 2, repeat: Infinity, delay: modules.indexOf(mod) * 0.4 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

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

      {/* Background blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-[-10%] right-[20%] w-[600px] h-[600px] rounded-full
            bg-[#c7caff]/40 dark:bg-blue-900/20 blur-[100px]"
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10%] left-[10%] w-[500px] h-[500px] rounded-full
            bg-[#d4c7ff]/40 dark:bg-purple-900/20 blur-[120px]"
          animate={{ scale: [1, 1.06, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        />
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center min-h-[calc(100dvh-4rem)]">

          {/* LEFT */}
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

            {/* Social proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="mt-10 flex items-center gap-3"
            >
              <div className="flex -space-x-2">
                {["bg-blue-500","bg-purple-500","bg-teal-500","bg-orange-500"].map((c, i) => (
                  <div key={i} className={`w-7 h-7 rounded-full ${c} border-2 border-white dark:border-gray-900 flex items-center justify-center text-white text-[9px] font-bold`}>
                    {["SK","MB","PN","JO"][i]}
                  </div>
                ))}
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold text-gray-700 dark:text-gray-300">500+</span> enterprises trust Solidsuite
              </p>
            </motion.div>
          </motion.div>

          {/* RIGHT: Interactive floating cards */}
          <div className="relative h-[480px] lg:h-[600px] hidden md:block">
            {modules.map((mod) => (
              <ModuleCard key={mod.id} mod={mod} mousePos={mousePos} />
            ))}

            {/* Dashed connector lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
              <defs>
                <marker id="dot" markerWidth="4" markerHeight="4" refX="2" refY="2">
                  <circle cx="2" cy="2" r="1.5" fill="currentColor" className="text-gray-300 dark:text-gray-600" />
                </marker>
              </defs>
              <line x1="18%" y1="12%" x2="54%" y2="8%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="5 4" className="text-gray-300 dark:text-gray-700" markerEnd="url(#dot)" />
              <line x1="54%" y1="8%" x2="36%" y2="46%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="5 4" className="text-gray-300 dark:text-gray-700" markerEnd="url(#dot)" />
              <line x1="36%" y1="46%" x2="12%" y2="72%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="5 4" className="text-gray-300 dark:text-gray-700" markerEnd="url(#dot)" />
              <line x1="36%" y1="46%" x2="54%" y2="68%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="5 4" className="text-gray-300 dark:text-gray-700" markerEnd="url(#dot)" />
            </svg>

            {/* Hint label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-gray-400 dark:text-gray-600 whitespace-nowrap"
            >
              Click any module to explore
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}
