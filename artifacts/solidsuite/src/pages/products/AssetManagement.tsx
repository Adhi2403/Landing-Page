import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { MonitorSmartphone, QrCode, RefreshCw, BarChart } from "lucide-react";
import { motion } from "framer-motion";

export default function AssetManagement() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-32">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 mb-24">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-500 mb-6">
              <MonitorSmartphone size={32} />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">Track Every Device. <br/><span className="text-purple-500">Everywhere.</span></h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              From procurement to retirement. Manage hardware, software licenses, and maintenance schedules with absolute precision.
            </p>
            <Button size="lg" className="h-14 px-8 text-lg bg-purple-500 hover:bg-purple-600 text-white">Book a Demo</Button>
          </div>
        </section>

        {/* Dashboard Mock */}
        <section className="container mx-auto px-4 md:px-6 mb-32">
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="aspect-[16/9] md:aspect-[21/9] bg-card border border-border rounded-2xl shadow-2xl flex items-center justify-center overflow-hidden"
          >
             <div className="w-full h-full bg-gradient-to-br from-purple-500/5 to-transparent flex flex-col p-6 gap-6">
               <div className="flex justify-between items-center mb-4">
                 <div className="h-10 w-64 bg-foreground rounded"></div>
                 <div className="h-10 w-32 bg-purple-500 rounded"></div>
               </div>
               
               <div className="flex-1 bg-background border border-border rounded-xl overflow-hidden flex flex-col">
                 <div className="h-12 border-b border-border bg-muted/30 flex items-center px-4 gap-4">
                   <div className="w-8 h-4 bg-muted rounded"></div>
                   <div className="w-32 h-4 bg-muted rounded"></div>
                   <div className="w-24 h-4 bg-muted rounded"></div>
                   <div className="w-24 h-4 bg-muted rounded"></div>
                 </div>
                 <div className="flex-1 p-4 flex flex-col gap-2">
                   {[1,2,3,4,5,6].map(i => (
                     <div key={i} className="h-14 bg-muted/20 border border-border/50 rounded flex items-center px-4 gap-4">
                       <div className="w-8 h-8 bg-purple-500/20 rounded"></div>
                       <div className="w-32 h-4 bg-foreground rounded"></div>
                       <div className="w-24 h-4 bg-muted-foreground rounded"></div>
                       <div className="w-24 h-6 bg-green-500/20 rounded-full"></div>
                     </div>
                   ))}
                 </div>
               </div>
            </div>
          </motion.div>
        </section>

        {/* Features Grid */}
        <section className="bg-muted/20 py-24 border-y border-border">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-16 text-center">Uncompromising Control</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "QR Code Tracking", desc: "Generate and scan QR codes from your mobile device to instantly update asset location and status.", icon: <QrCode className="text-purple-500" /> },
                { title: "Lifecycle Management", desc: "Track depreciation, warranty expirations, and automatically schedule maintenance.", icon: <RefreshCw className="text-purple-500" /> },
                { title: "Financial Reporting", desc: "Detailed reports on asset value, upcoming procurement needs, and software license usage.", icon: <BarChart className="text-purple-500" /> }
              ].map((f, i) => (
                <div key={i} className="bg-card border border-border rounded-xl p-8 shadow-sm">
                  <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-6">
                    {f.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      
      <Footer />
    </div>
  );
}