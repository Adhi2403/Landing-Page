import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
import { useTheme } from "../theme-provider";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const SCROLL_TOP_SHOW = 80;
const SCROLL_DELTA = 6;

const HOME_NAV_ITEMS = [
  { id: "about", label: "About", href: "#about" },
  { id: "security", label: "Security", href: "#security" },
  { id: "features", label: "Features", href: "#features" },
  { id: "products", label: "Products", href: "#products" },
  { id: "dashboard-previews", label: "Platform", href: "#dashboard-previews" },
  { id: "how-it-works", label: "How it works", href: "#how-it-works" },
];

const PRODUCT_NAV_ITEMS = [
  { id: "key-features", label: "Features", href: "#key-features" },
  { id: "workflow", label: "Workflow", href: "#workflow" },
  { id: "ecosystem-integration", label: "Integration", href: "#ecosystem-integration" },
  { id: "benefits", label: "Benefits", href: "#benefits" },
  { id: "get-started", label: "Get Started", href: "#get-started" },
];

export default function Navbar() {
  const location = usePathname();
  const [mounted, setMounted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { theme, setTheme } = useTheme();
  const lastScrollY = useRef(0);
  const mobileMenuOpenRef = useRef(false);
  mobileMenuOpenRef.current = mobileMenuOpen;
  const isProductPage = location.startsWith("/products/");
  const navItems = isProductPage ? PRODUCT_NAV_ITEMS : HOME_NAV_ITEMS;
  const ctaHref = isProductPage ? "#get-started" : "#contact";
  const ctaLabel = isProductPage ? "Get Started" : "Contact us";

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    let rafId = 0;

    const updateActiveSection = () => {
      const navHeight = 100;
      const viewportTop = navHeight;
      const viewportBottom = window.innerHeight;
      const firstSectionEl = document.getElementById(sectionIds[0] ?? "");

      if (firstSectionEl) {
        const firstTop = firstSectionEl.getBoundingClientRect().top;
        if (firstTop > navHeight + 24) {
          setActiveSection((prev) => (prev === "" ? prev : ""));
          return;
        }
      }

      const sections = sectionIds
        .map((id) => ({ id, el: document.getElementById(id) }))
        .filter((s): s is { id: string; el: HTMLElement } => s.el !== null);

      if (!sections.length) return;

      let bestId = sections[0].id;
      let bestRatio = -1;

      for (const { id, el } of sections) {
        const rect = el.getBoundingClientRect();
        const visibleTop = Math.max(rect.top, viewportTop);
        const visibleBottom = Math.min(rect.bottom, viewportBottom);
        const visibleHeight = Math.max(0, visibleBottom - visibleTop);
        const sectionHeight = Math.max(1, rect.height);
        const ratio = visibleHeight / sectionHeight;

        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestId = id;
        }
      }

      let nextActive = bestId;
      if (bestRatio <= 0.02) {
        const probeY = navHeight + 24;
        let nearest = bestId;
        let nearestDistance = Number.POSITIVE_INFINITY;
        for (const { id, el } of sections) {
          const rect = el.getBoundingClientRect();
          const distance = Math.abs(rect.top - probeY);
          if (distance < nearestDistance) {
            nearest = id;
            nearestDistance = distance;
          }
        }
        nextActive = nearest;
      }

      setActiveSection((prev) => (prev === nextActive ? prev : nextActive));
    };

    const onScrollOrResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [navItems]);

  const linkBase =
    "rounded-full px-3 py-1.5 text-sm font-medium transition-colors outline-none " +
    "focus-visible:ring-2 focus-visible:ring-[#17479E]/30 dark:focus-visible:ring-white/35";

  const navLinkClass = (id: string) =>
    cn(
      linkBase,
      activeSection === id
        ? "bg-slate-900/[0.06] text-[#17479E] font-medium dark:bg-white/10 dark:text-[#8FB5FF]"
        : "text-slate-600 hover:bg-slate-900/[0.06] hover:text-slate-900 dark:text-white/75 dark:hover:bg-white/8 dark:hover:text-white"
    );

  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      if (mobileMenuOpenRef.current) {
        lastScrollY.current = y;
        return;
      }

      const prev = lastScrollY.current;
      const delta = y - prev;

      if (y < SCROLL_TOP_SHOW) {
        setNavVisible(true);
      } else if (delta > SCROLL_DELTA) {
        setNavVisible(false);
      } else if (delta < -SCROLL_DELTA) {
        setNavVisible(true);
      }

      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      className={cn(
        "fixed left-0 right-0 top-0 z-50 border-b border-transparent bg-transparent transition-transform duration-300 ease-out",
        navVisible ? "translate-y-0" : "-translate-y-[calc(100%+12px)]"
      )}
    >
      <div className="mx-auto max-w-6xl px-2 pt-4 md:px-4 md:pt-5">
        <div
          className={cn(
            "grid w-full min-w-0 grid-cols-2 items-center gap-2 rounded-full border border-slate-200/80 bg-white/95 px-3 py-2 shadow-[0_8px_32px_rgba(15,23,42,0.06)] backdrop-blur-md transition-shadow duration-300 md:grid-cols-[auto_auto_auto] md:justify-between md:px-4 dark:border-white/10 dark:bg-[radial-gradient(80%_140%_at_50%_50%,rgba(92,78,174,0.2)_0%,rgba(42,50,105,0.14)_35%,rgba(20,26,58,0)_70%),linear-gradient(90deg,#0b1433_0%,#101b3f_45%,#0b1433_100%)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.24)] dark:backdrop-blur-none",
            isScrolled &&
              "shadow-[0_14px_44px_rgba(15,23,42,0.1)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.35)]"
          )}
        >
          <Link href="/" className="min-w-0 justify-self-start">
            <div className="group flex cursor-pointer items-center gap-2">
              <div
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#17479E] text-xl font-bold tracking-tighter text-white transition-all group-hover:shadow-[0_0_15px_rgba(23,71,158,0.5)] dark:bg-slate-600 dark:group-hover:shadow-[0_0_14px_rgba(148,163,184,0.22)]"
              >
                S
              </div>
              <span className="hidden text-xl font-bold tracking-tight text-slate-900 sm:block dark:text-white">
                Solidsuite
              </span>
            </div>
          </Link>

          <nav className="hidden min-w-0 items-center justify-self-center gap-2 md:col-start-2 md:row-start-1 md:flex">
            {navItems.map((item) => (
              <a key={item.id} href={item.href} className={navLinkClass(item.id)}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="col-start-2 flex shrink-0 items-center justify-end gap-2 md:col-start-3 md:justify-self-end">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-colors hover:bg-slate-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/15 md:h-10 md:w-10"
              aria-label="Toggle theme"
            >
              {!mounted ? (
                <Moon className="h-[18px] w-[18px]" />
              ) : theme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" />
              ) : (
                <Moon className="h-[18px] w-[18px]" />
              )}
            </button>

            <a
              href={ctaHref}
              className="hidden items-center gap-2 rounded-full bg-[#17479E] py-1.5 pl-5 pr-1.5 text-sm font-medium text-white transition-colors hover:bg-[#1F5BC7] md:inline-flex dark:bg-white dark:text-[#242529] dark:hover:bg-white/90"
            >
              {ctaLabel}
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 dark:bg-[#ececee]">
                <ArrowUpRight className="h-4 w-4 text-white dark:text-[#242529]" strokeWidth={2.25} />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-full text-slate-800 dark:text-white md:hidden"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xl dark:border-white/10 dark:bg-[#242529] md:hidden"
            >
              <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(navLinkClass(item.id), "flex justify-center py-2.5 text-base")}
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href={ctaHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#17479E] py-3 pl-6 pr-2 text-base font-medium text-white dark:bg-white dark:text-[#242529]"
                >
                  {ctaLabel}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 dark:bg-[#ececee]">
                    <ArrowUpRight className="h-4 w-4 text-white dark:text-[#242529]" strokeWidth={2.25} />
                  </span>
                </a>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
