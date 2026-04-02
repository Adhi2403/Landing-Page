import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <div className="flex-1 w-full max-w-xl">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Ready to upgrade your workplace?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Talk to our team to see how Solidsuite can replace your disconnected tools and bring order to your organization.
            </p>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">1</div>
                <div>
                  <h4 className="font-semibold text-lg">Discovery Call</h4>
                  <p className="text-muted-foreground">We'll discuss your current stack and pain points.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">2</div>
                <div>
                  <h4 className="font-semibold text-lg">Custom Demo</h4>
                  <p className="text-muted-foreground">See a tailored instance of Solidsuite matching your use case.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold shrink-0">3</div>
                <div>
                  <h4 className="font-semibold text-lg">Migration Plan</h4>
                  <p className="text-muted-foreground">A clear roadmap to move off legacy tools with zero downtime.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md">
            <div className="bg-card border border-border rounded-2xl shadow-xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[50px] -translate-y-1/2 translate-x-1/2 rounded-full pointer-events-none"></div>
              
              <h3 className="text-2xl font-semibold mb-6">Request a Demo</h3>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <Label htmlFor="name">Work Email</Label>
                  <Input id="email" type="email" placeholder="you@company.com" className="bg-background/50 h-12 transition-all focus:bg-background" />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="John" className="bg-background/50 h-12 transition-all focus:bg-background" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" className="bg-background/50 h-12 transition-all focus:bg-background" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Acme Inc." className="bg-background/50 h-12 transition-all focus:bg-background" />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message">How can we help?</Label>
                  <Textarea id="message" placeholder="Tell us about your current challenges..." className="bg-background/50 min-h-[100px] transition-all focus:bg-background resize-none" />
                </div>
                
                <Button className="w-full h-12 text-md mt-4 group">
                  Submit Request
                  <Send className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
                
                <p className="text-xs text-center text-muted-foreground mt-4">
                  By submitting, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}