import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Headset, Timer, Tags, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, hoverLift, staggerContainer } from "@/lib/motion";

export default function Helpdesk() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32">
        <section className="container mx-auto px-4 md:px-6 mb-24">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-orange-500/10 text-orange-500 mb-6">
              <Headset size={32} />
            </div>
            <motion.h1 variants={fadeUp(40, 0.95)} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Resolve Issues. <br/><span className="text-orange-500">Faster.</span></motion.h1>
            <motion.p variants={fadeUp(24, 0.8)} className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              A unified queue for IT and facilities. Intelligent routing, strict SLA enforcement, and beautiful agent interfaces.
            </motion.p>
            <motion.div variants={fadeUp(18, 0.7)}>
              <Button size="lg" className="h-14 px-8 text-lg bg-[#17479E] hover:bg-[#1F5BC7] text-white">Book a Demo</Button>
            </motion.div>
          </motion.div>
        </section>

        <section className="container mx-auto px-4 md:px-6 mb-32">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp(34, 0.9)}
            className="aspect-[16/9] md:aspect-[21/9] bg-card border border-border rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden"
          >
             <div className="w-full h-full bg-gradient-to-br from-orange-500/5 to-transparent flex flex-col p-6 gap-6">
               <div className="flex justify-between items-center mb-2">
                 <div className="h-8 w-48 bg-foreground rounded"></div>
               </div>
               
               <div className="flex-1 flex gap-6 overflow-hidden">
                  <div className="w-1/3 bg-background border border-border rounded-xl p-4 flex flex-col gap-3 overflow-y-auto">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className={`p-4 rounded-lg border ${i === 1 ? 'border-orange-500 bg-orange-500/5' : 'border-border bg-card'}`}>
                        <div className="flex justify-between mb-2">
                          <div className="h-4 w-20 bg-foreground rounded"></div>
                          <div className="h-4 w-12 bg-red-500/20 rounded"></div>
                        </div>
                        <div className="h-3 w-full bg-muted-foreground/50 rounded mb-2"></div>
                        <div className="h-3 w-2/3 bg-muted-foreground/50 rounded"></div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex-1 bg-background border border-border rounded-xl flex flex-col">
                    <div className="p-6 border-b border-border">
                      <div className="h-8 w-64 bg-foreground rounded mb-4"></div>
                      <div className="flex gap-4">
                        <div className="h-6 w-24 bg-orange-500/20 rounded-full"></div>
                        <div className="h-6 w-24 bg-muted rounded-full"></div>
                      </div>
                    </div>
                    <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
                       <div className="flex gap-4">
                         <div className="w-10 h-10 rounded-full bg-muted shrink-0"></div>
                         <div className="flex-1 bg-muted/30 p-4 rounded-xl rounded-tl-none">
                           <div className="h-4 w-full bg-foreground rounded mb-2"></div>
                           <div className="h-4 w-3/4 bg-foreground rounded"></div>
                         </div>
                       </div>
                       <div className="flex gap-4 flex-row-reverse">
                         <div className="w-10 h-10 rounded-full bg-orange-500/20 shrink-0"></div>
                         <div className="flex-1 bg-orange-500/10 p-4 rounded-xl rounded-tr-none">
                           <div className="h-4 w-full bg-foreground rounded mb-2"></div>
                         </div>
                       </div>
                    </div>
                    <div className="p-4 border-t border-border">
                      <div className="h-12 bg-muted/50 rounded-lg border border-border w-full"></div>
                    </div>
                  </div>
               </div>
            </div>
          </motion.div>
        </section>

        <section className="bg-muted/20 py-24 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-16 text-center">Built for Agent Productivity</h2>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {[
                { title: "SLA Monitoring", desc: "Automated escalations when tickets breach response or resolution time agreements.", icon: <Timer className="text-orange-500" /> },
                { title: "Auto-Routing", desc: "Route tickets based on category, urgency, or agent availability to ensure fast resolution.", icon: <Workflow className="text-orange-500" /> },
                { title: "Smart Categorization", desc: "Automatically tag and categorize incoming requests based on content analysis.", icon: <Tags className="text-orange-500" /> }
              ].map((f, i) => (
                <motion.div
                  key={i}
                  variants={hoverLift}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  transition={{ duration: 0.3 }}
                  className="bg-card border border-border rounded-xl p-8 shadow-sm"
                >
                  <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center mb-6">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}