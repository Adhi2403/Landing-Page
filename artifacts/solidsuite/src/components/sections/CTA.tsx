import { motion } from "framer-motion";
import { Link } from "wouter";

export default function CTA() {
  return (
    <section className="relative py-32 overflow-hidden bg-foreground">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <motion.div
          className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-primary opacity-20 blur-[100px]"
          initial={{ y: -14, opacity: 0.18 }}
          whileInView={{ y: 14, opacity: 0.32 }}
          viewport={{ once: true, margin: "-20% 0px -20% 0px" }}
          transition={{ duration: 1.15, ease: "easeOut" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-background mb-6">
            Run your entire workplace from one platform.
          </h2>
          <p className="text-xl text-muted/80 mb-10">
            Join forward-thinking enterprises that have replaced chaos with command. 
            Stop buying disjointed tools. Start using Solidsuite.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#contact" className="group premium-button relative inline-flex h-14 items-center justify-center overflow-hidden rounded-md bg-[#17479E] px-8 font-medium text-white shadow-2xl hover:bg-[#1F5BC7] focus:outline-none focus:ring-2 focus:ring-[#17479E] focus:ring-offset-2 focus:ring-offset-foreground w-full sm:w-auto">
              <div className="absolute inset-0 flex h-full w-full justify-center [transform:skew(-12deg)_translateX(-100%)] group-hover:duration-1000 group-hover:[transform:skew(-12deg)_translateX(100%)]">
                <div className="relative h-full w-8 bg-white/20" />
              </div>
              <span className="relative text-lg">Book a Demo</span>
            </a>
            
            <Link href="/products/hrms">
              <button className="inline-flex h-14 items-center justify-center rounded-md border border-background/20 bg-background/5 px-8 font-medium text-background transition-colors hover:bg-background/10 w-full sm:w-auto text-lg">
                Explore Products
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}