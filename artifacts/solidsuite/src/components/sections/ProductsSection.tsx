import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { Users, MonitorSmartphone, Headset, Utensils, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: "hrms",
    name: "HRMS",
    icon: <Users className="w-8 h-8" />,
    color: "from-blue-500 to-cyan-400",
    shadowColor: "rgba(59,130,246,0.3)",
    title: "People Operations",
    description: "The modern system of record for your workforce. Onboarding, payroll, time-off, and performance all in one fluid interface.",
    useCase: "For HR Directors who want to spend less time on paperwork and more time building culture.",
    path: "/products/hrms"
  },
  {
    id: "assets",
    name: "Asset Management",
    icon: <MonitorSmartphone className="w-8 h-8" />,
    color: "from-purple-500 to-pink-500",
    shadowColor: "rgba(168,85,247,0.3)",
    title: "Complete Visibility",
    description: "Every laptop, monitor, and software license tracked, depreciated, and managed from procurement to retirement.",
    useCase: "For IT Managers tired of losing track of expensive hardware across remote teams.",
    path: "/products/asset-management"
  },
  {
    id: "helpdesk",
    name: "Helpdesk",
    icon: <Headset className="w-8 h-8" />,
    color: "from-orange-500 to-amber-400",
    shadowColor: "rgba(249,115,22,0.3)",
    title: "Intelligent Support",
    description: "Stop dropping the ball. A unified queue for IT and facilities with automated routing and strict SLA enforcement.",
    useCase: "For Support Leads who need to bring order to the chaos of Slack messages and email requests.",
    path: "/products/helpdesk"
  },
  {
    id: "food",
    name: "Food Voting",
    icon: <Utensils className="w-8 h-8" />,
    color: "from-emerald-500 to-teal-400",
    shadowColor: "rgba(16,185,129,0.3)",
    title: "Cafeteria Command",
    description: "Eliminate food waste. Let employees vote on weekly menus, track dietary restrictions, and optimize catering costs.",
    useCase: "For Facility Managers looking to optimize spend and keep the team happy.",
    path: "/products/food-voting"
  }
];

export default function ProductsSection() {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="products" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-sm font-semibold tracking-wider text-primary uppercase mb-3">Our Products</h2>
          <h3 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Deep focus. Infinite power.</h3>
        </div>

        <div className="relative max-w-6xl mx-auto h-[600px] flex items-center justify-center">
          {products.map((product, idx) => {
            const isActive = idx === activeIdx;
            const isPrev = idx === (activeIdx - 1 + products.length) % products.length;
            const isNext = idx === (activeIdx + 1) % products.length;
            
            let xOffset = "0%";
            let zIndex = 10;
            let scale = 1;
            let opacity = 1;
            let blur = "0px";

            if (isActive) {
              xOffset = "0%";
              zIndex = 30;
              scale = 1;
            } else if (isPrev) {
              xOffset = "-35%";
              zIndex = 20;
              scale = 0.85;
              opacity = 0.6;
              blur = "4px";
            } else if (isNext) {
              xOffset = "35%";
              zIndex = 20;
              scale = 0.85;
              opacity = 0.6;
              blur = "4px";
            } else {
              xOffset = "0%";
              zIndex = 0;
              scale = 0.7;
              opacity = 0;
            }

            return (
              <motion.div
                key={product.id}
                className="absolute top-1/2 left-1/2 w-full max-w-[500px] cursor-pointer perspective-[1000px]"
                animate={{ 
                  x: `calc(-50% + ${xOffset})`,
                  y: "-50%",
                  scale,
                  opacity,
                  zIndex,
                  filter: `blur(${blur})`
                }}
                transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                onClick={() => !isActive && setActiveIdx(idx)}
              >
                <motion.div 
                  className={`bg-card border border-border rounded-3xl p-10 flex flex-col h-[480px] shadow-2xl`}
                  whileHover={isActive ? { rotateX: 5, rotateY: -5, boxShadow: `0 30px 60px -10px ${product.shadowColor}` } : {}}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center text-white mb-8 shadow-lg`}>
                    {product.icon}
                  </div>
                  
                  <h4 className="text-3xl font-bold mb-4">{product.name}</h4>
                  <div className="text-lg font-medium mb-4 text-foreground/90">{product.title}</div>
                  <p className="text-muted-foreground mb-8 line-clamp-3">{product.description}</p>
                  
                  <div className="mt-auto">
                    <div className="text-sm bg-muted/50 p-4 rounded-xl border border-border mb-6">
                      <span className="font-semibold block mb-1">Use Case:</span>
                      <span className="text-muted-foreground">{product.useCase}</span>
                    </div>
                    
                    {isActive && (
                      <Link href={product.path}>
                        <Button className="w-full group" size="lg">
                          Know More
                          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {products.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`w-3 h-3 rounded-full transition-all ${idx === activeIdx ? 'bg-primary w-8' : 'bg-muted-foreground/30 hover:bg-muted-foreground/60'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}