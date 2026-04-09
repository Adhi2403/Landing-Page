import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Users, ShieldCheck, Zap, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp, hoverLift, staggerContainer } from "@/lib/motion";

export default function HRMS() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 mb-24">
          <motion.div
            variants={staggerContainer(0.12)}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-500/10 text-blue-500 mb-6">
              <Users size={32} />
            </div>
            <motion.h1 variants={fadeUp(40, 0.95)} className="text-5xl md:text-7xl font-bold tracking-tight mb-6">People Operations, <br/><span className="text-blue-500">Simplified.</span></motion.h1>
            <motion.p variants={fadeUp(24, 0.8)} className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Manage your entire employee lifecycle from a single, beautiful interface. Onboarding, payroll, leave management, and org charts.
            </motion.p>
            <motion.div variants={fadeUp(18, 0.7)}>
              <Button size="lg" className="h-14 px-8 text-lg bg-[#17479E] hover:bg-[#1F5BC7] text-white">Book a Demo</Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Dashboard Mock */}
        <section className="container mx-auto px-4 md:px-6 mb-32">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp(34, 0.9)}
            className="aspect-[16/9] md:aspect-[21/9] bg-card border border-border rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden"
          >
            <div className="w-full h-full bg-gradient-to-br from-blue-500/5 to-transparent flex flex-col p-6 gap-6">
               <div className="h-10 w-48 bg-foreground rounded mb-4"></div>
               <div className="grid grid-cols-3 gap-6">
                 <div className="h-32 bg-background border border-border rounded-xl p-4">
                   <div className="h-4 w-20 bg-muted mb-4 rounded"></div>
                   <div className="h-10 w-24 bg-blue-500 rounded"></div>
                 </div>
                 <div className="h-32 bg-background border border-border rounded-xl p-4">
                   <div className="h-4 w-20 bg-muted mb-4 rounded"></div>
                   <div className="h-10 w-24 bg-foreground rounded"></div>
                 </div>
                 <div className="h-32 bg-background border border-border rounded-xl p-4">
                   <div className="h-4 w-20 bg-muted mb-4 rounded"></div>
                   <div className="h-10 w-24 bg-foreground rounded"></div>
                 </div>
               </div>
               <div className="flex-1 bg-background border border-border rounded-xl flex">
                 <div className="w-64 border-r border-border p-4 flex flex-col gap-3">
                   {[1,2,3,4].map(i => <div key={i} className="h-10 bg-muted/50 rounded w-full"></div>)}
                 </div>
                 <div className="flex-1 p-6">
                    <div className="h-full w-full rounded border border-dashed border-border flex items-end justify-between px-10">
                      {[40, 60, 45, 80, 50, 70].map((h, i) => (
                        <div key={i} className="w-12 bg-blue-500/40 rounded-t" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                 </div>
               </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="bg-muted/20 py-24 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-16 text-center">Everything your HR team needs</h2>
            <motion.div
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
              variants={staggerContainer(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
            >
              {[
                { title: "Automated Onboarding", desc: "Trigger IT provisioning and facility requests automatically when a new hire is added.", icon: <Workflow className="text-blue-500" /> },
                { title: "Dynamic Org Charts", desc: "Interactive, automatically updated organization charts that reflect your current hierarchy.", icon: <Users className="text-blue-500" /> },
                { title: "Leave Management", desc: "Streamlined approval workflows with real-time balance tracking and calendar integrations.", icon: <Zap className="text-blue-500" /> },
                { title: "Compliance & Security", desc: "Enterprise-grade data protection for sensitive employee information.", icon: <ShieldCheck className="text-blue-500" /> }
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
                  <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-6">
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