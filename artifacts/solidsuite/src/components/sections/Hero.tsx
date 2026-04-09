import { useState, useEffect } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { ArrowRight, Users, Package, UserCheck, Utensils, Headphones, ChevronDown } from "lucide-react";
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
    floatY: [0, -4, 0],
    floatDuration: 5.2,
    floatDelay: 0,
    parallax: { x: -7, y: -5 },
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
    y: "1%",
    rotate: 2,
    floatY: [0, -4, 1, 0],
    floatDuration: 5.6,
    floatDelay: 0.8,
    parallax: { x: 6, y: -7 },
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
    y: "36%",
    rotate: -1,
    floatY: [0, -3, 0],
    floatDuration: 4.8,
    floatDelay: 1.4,
    parallax: { x: -4, y: 4 },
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
    y: "66%",
    rotate: 2,
    floatY: [0, -4, 0],
    floatDuration: 6,
    floatDelay: 0.4,
    parallax: { x: -7, y: 6 },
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
    y: "61%",
    rotate: -2,
    floatY: [0, -4, 1, 0],
    floatDuration: 5.4,
    floatDelay: 1.8,
    parallax: { x: 7, y: 7 },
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
      className="absolute z-30 cursor-pointer"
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
        scale: 1.05,
        rotate: 0,
        zIndex: 20,
        boxShadow: `0 10px 30px ${mod.glow}`,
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
          bg-white dark:bg-gray-900
          border border-white dark:border-white/12
          shadow-[0_3px_14px_rgba(0,0,0,0.07)] dark:shadow-[0_3px_14px_rgba(0,0,0,0.35)]
          backdrop-blur-sm w-auto min-w-[210px] max-w-[320px] transition-shadow duration-300"
        style={{ rotate: `${mod.rotate}deg` }}
      >
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${mod.bg}`}>
          <Icon className={`w-5 h-5 ${mod.color}`} />
        </div>
        <div>
          <p className="mb-0.5 whitespace-nowrap text-sm font-semibold leading-none text-gray-900 dark:text-white">
            {mod.label}
          </p>
          <p className="whitespace-nowrap text-xs leading-none text-gray-500 dark:text-gray-400">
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
            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-[64px] xl:text-7xl font-bold tracking-tight leading-[1.08] mb-6
                text-gray-900 dark:text-white"
            >
              Where Your<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600
                dark:from-blue-400 dark:to-purple-400">
                Workplace
              </span>
              <br />
              Comes Together.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed mb-10 max-w-md"
            >
              Manage employees, spaces, assets, and operations in one connected system.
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
                className="rounded-full border-0 px-7 h-12 text-base font-semibold shadow-none
                  bg-[#17479E] text-white hover:bg-[#1F5BC7] hover:text-white
                  dark:bg-white dark:text-[#242529] dark:hover:bg-white/90
                  hover:scale-[1.02] transition-all group"
              >
                Book a Demo
                <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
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
          <div className="relative hidden h-[500px] lg:h-[590px] md:block">
            {modules.map((mod) => (
              <ModuleCard key={mod.id} mod={mod} mousePos={mousePos} />
            ))}

            {/* Dashed connector lines */}
            <svg className="absolute inset-0 z-0 h-full w-full pointer-events-none" aria-hidden="true">
              <defs>
                <marker id="dot" markerWidth="4" markerHeight="4" refX="2" refY="2">
                  <circle cx="2" cy="2" r="1.5" fill="currentColor" className="text-gray-300 dark:text-gray-500/70" />
                </marker>
              </defs>
              <line x1="26%" y1="12.5%" x2="58%" y2="10%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="4 4" className="text-gray-300 dark:text-gray-600/60" markerEnd="url(#dot)" />
              <line x1="58%" y1="10%" x2="40%" y2="42%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="4 4" className="text-gray-300 dark:text-gray-600/60" markerEnd="url(#dot)" />
              <line x1="40%" y1="42%" x2="20%" y2="73%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="4 4" className="text-gray-300 dark:text-gray-600/60" markerEnd="url(#dot)" />
              <line x1="40%" y1="42%" x2="58%" y2="68%" stroke="currentColor" strokeWidth="1"
                strokeDasharray="4 4" className="text-gray-300 dark:text-gray-600/60" markerEnd="url(#dot)" />
            </svg>

          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.1 }}
        className="pointer-events-none absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 text-gray-500 dark:text-gray-500 md:flex"
      >
        <span className="text-xs font-semibold tracking-[0.2em]">SCROLL</span>
        <ChevronDown className="h-4 w-4" />
      </motion.div>
    </section>
  );
}
