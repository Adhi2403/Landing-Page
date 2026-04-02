import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4 group cursor-pointer">
              <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-primary-foreground font-bold text-xl tracking-tighter group-hover:shadow-[0_0_15px_rgba(59,130,246,0.5)] transition-all">
                S
              </div>
              <span className="font-bold text-xl tracking-tight">Solidsuite</span>
            </div>
            <p className="text-muted-foreground text-sm mb-6">
              The operating system for modern workplaces. Unified HR, assets, helpdesk, and facilities.
            </p>
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} Solidpro. All rights reserved.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Products</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/products/hrms" className="text-muted-foreground hover:text-primary transition-colors">HRMS</Link></li>
              <li><Link href="/products/asset-management" className="text-muted-foreground hover:text-primary transition-colors">Asset Management</Link></li>
              <li><Link href="/products/helpdesk" className="text-muted-foreground hover:text-primary transition-colors">Helpdesk</Link></li>
              <li><Link href="/products/food-voting" className="text-muted-foreground hover:text-primary transition-colors">Food Voting</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Careers</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Blog</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Security</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}