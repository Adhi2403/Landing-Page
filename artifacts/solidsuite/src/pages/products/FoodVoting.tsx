import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Utensils, Heart, PieChart, CalendarDays } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, hoverLift, staggerContainer } from "@/lib/motion";

export default function FoodVoting() {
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
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/10 text-emerald-500 mb-6">
              <Utensils size={32} />
            </div>
            <motion.h1 variants={fadeUp(40, 0.95)} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Cafeteria <br/><span className="text-emerald-500">Command.</span></motion.h1>
            <motion.p variants={fadeUp(24, 0.8)} className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Eliminate food waste. Let employees vote on weekly menus, track dietary restrictions, and optimize catering costs.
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
             <div className="w-full h-full bg-gradient-to-br from-emerald-500/5 to-transparent flex flex-col p-6 gap-6">
               <div className="flex justify-between items-center mb-4">
                 <div className="h-10 w-48 bg-foreground rounded"></div>
                 <div className="flex gap-2">
                   <div className="h-10 w-10 bg-muted rounded-full"></div>
                   <div className="h-10 w-10 bg-emerald-500/20 rounded-full"></div>
                 </div>
               </div>
               
               <div className="grid grid-cols-4 gap-6 flex-1">
                 {[1,2,3,4].map((day) => (
                   <div key={day} className="bg-background border border-border rounded-xl p-4 flex flex-col h-full">
                     <div className="h-6 w-24 bg-muted mb-4 rounded"></div>
                     <div className="flex-1 flex flex-col gap-3">
                       <div className="h-32 bg-muted/50 rounded-lg w-full mb-2 border border-border relative overflow-hidden flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                             <Utensils size={24} />
                          </div>
                       </div>
                       <div className="h-4 w-3/4 bg-foreground rounded"></div>
                       <div className="h-3 w-1/2 bg-muted-foreground rounded mb-4"></div>
                       <div className="mt-auto h-10 w-full bg-emerald-500/10 border border-emerald-500/30 rounded flex items-center justify-center text-sm font-medium text-emerald-500">
                         Vote
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          </motion.div>
        </section>

        <section className="bg-muted/20 py-24 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-16 text-center">Optimize Corporate Dining</h2>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {[
                { title: "Weekly Menu Voting", desc: "Employees vote on proposed menus, ensuring catering orders match actual demand.", icon: <CalendarDays className="text-emerald-500" /> },
                { title: "Dietary Preferences", desc: "Securely track allergies and dietary restrictions (vegan, halal, kosher) to ensure everyone is accommodated safely.", icon: <Heart className="text-emerald-500" /> },
                { title: "Consumption Analytics", desc: "Track food popularity and waste over time to optimize future catering spend.", icon: <PieChart className="text-emerald-500" /> }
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
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-6">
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