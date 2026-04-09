import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Footer() {
  const companyLinks = [
    { label: "About Us", href: "#about" },
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Contact Us", href: "#contact" },
  ];

  const productLinks = [
    { label: "HRMS", href: "/products/hrms" },
    { label: "Asset Management", href: "/products/asset-management" },
    { label: "Helpdesk", href: "/products/helpdesk" },
    { label: "Food Voting", href: "/products/food-voting" },
  ];

  return (
    <motion.footer
      className="bg-background pt-0"
      initial={{ opacity: 0, y: 70, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative w-full overflow-hidden rounded-none px-6 py-10
          md:px-10 md:py-12 lg:px-12 lg:py-14
          bg-[linear-gradient(135deg,rgba(226,232,255,0.9)_0%,rgba(242,239,255,0.92)_28%,rgba(238,246,255,0.9)_62%,rgba(245,239,255,0.9)_100%)]
          dark:bg-[linear-gradient(130deg,#070c20_0%,#0a1433_34%,#121030_62%,#090e24_100%)]"
      >
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-20 bottom-[-26%] h-[320px] w-[320px] rounded-full blur-3xl
              bg-[radial-gradient(circle,rgba(99,102,241,0.3)_0%,rgba(99,102,241,0)_72%)]
              dark:bg-[radial-gradient(circle,rgba(99,102,241,0.36)_0%,rgba(99,102,241,0)_72%)]"
          />
          <div
            className="absolute right-[-12%] top-[-24%] h-[340px] w-[340px] rounded-full blur-3xl
              bg-[radial-gradient(circle,rgba(59,130,246,0.26)_0%,rgba(59,130,246,0)_74%)]
              dark:bg-[radial-gradient(circle,rgba(59,130,246,0.3)_0%,rgba(59,130,246,0)_74%)]"
          />
          <div
            className="absolute left-[38%] top-[56%] h-[280px] w-[280px] rounded-full blur-3xl
              bg-[radial-gradient(circle,rgba(236,72,153,0.18)_0%,rgba(236,72,153,0)_72%)]
              dark:bg-[radial-gradient(circle,rgba(236,72,153,0.24)_0%,rgba(236,72,153,0)_72%)]"
          />
          <div
            className="absolute left-[18%] top-[10%] h-[240px] w-[240px] rounded-full blur-3xl
              bg-[radial-gradient(circle,rgba(34,197,94,0.12)_0%,rgba(34,197,94,0)_72%)]
              dark:bg-[radial-gradient(circle,rgba(34,197,94,0.16)_0%,rgba(34,197,94,0)_72%)]"
          />
        </div>

        <div className="relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr_0.9fr_1fr]">
            <div className="space-y-5">
              <h2 className="max-w-xl text-3xl font-semibold leading-tight text-foreground md:text-[2.2rem]">
                Interested in working together, trying the platform, or simply learning more?
              </h2>
              <div className="pt-3">
                <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">Contact us at</p>
                <a
                  href="mailto:hello@solidsuite.app"
                  className="mt-2 inline-flex items-center gap-1 text-base font-medium text-foreground transition-opacity hover:opacity-80"
                >
                  hello@solidsuite.app
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Company</h4>
              <ul className="space-y-2.5 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Products</h4>
              <ul className="space-y-2.5 text-sm">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 text-sm font-semibold text-foreground">Newsletter</h4>
              <label htmlFor="footer-email" className="mb-2 block text-xs text-muted-foreground">
                Email
              </label>
              <div className="flex flex-col gap-3">
                <input
                  id="footer-email"
                  type="email"
                  placeholder="name@company.com"
                  className="h-10 w-full rounded-md border border-border/70 bg-background/70 px-3 text-sm text-foreground
                    placeholder:text-muted-foreground outline-none transition
                    focus:border-primary/70 focus:ring-2 focus:ring-primary/20 dark:bg-background/30"
                />
                <button
                  type="button"
                  className="inline-flex h-10 items-center justify-center rounded-md bg-[#17479E] px-4 text-sm font-semibold
                    border-0 text-white transition hover:bg-[#1F5BC7]
                    dark:bg-white dark:text-[#17479E] dark:hover:bg-white/90"
                >
                  Submit
                </button>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-8">
            <p
              className="select-none bg-gradient-to-r from-blue-900 via-blue-600 to-sky-400 bg-clip-text
                text-center text-[52px] font-black leading-none tracking-tight text-transparent
                dark:from-white dark:via-blue-300 dark:to-sky-300
                sm:text-[74px] md:text-[96px] lg:text-[128px]"
            >
              Solidsuite
            </p>

            <div className="mt-5 flex flex-col gap-3 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
              <p>&copy; {new Date().getFullYear()} Solidpro. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <a href="#" className="transition-colors hover:text-foreground">LinkedIn</a>
                <a href="#" className="transition-colors hover:text-foreground">Facebook</a>
                <a href="#" className="transition-colors hover:text-foreground">Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}