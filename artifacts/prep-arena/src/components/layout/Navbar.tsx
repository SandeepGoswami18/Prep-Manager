import { Link, useLocation } from "wouter";
import { Terminal, Zap, Code2, Trophy, ArrowRightLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [location] = useLocation();

  const navLinks = [
    { href: "/visualize", label: "Visualizer", icon: Zap },
    { href: "/compare", label: "Compare", icon: ArrowRightLeft },
    { href: "/practice", label: "Practice", icon: Code2 },
    { href: "/progress", label: "Progress", icon: Trophy },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] group-hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transition-all duration-300">
            <Terminal className="w-4 h-4 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-wide glow-text">PrepArena</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = location === link.href;
            const Icon = link.icon;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                  isActive 
                    ? "bg-primary/15 text-primary glow-primary" 
                    : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary border border-white/5">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
            <span className="text-xs font-mono text-muted-foreground">Engine Active</span>
          </div>
          <button className="md:hidden p-2 text-muted-foreground hover:text-foreground">
            {/* Mobile menu toggle could go here */}
            <Terminal className="w-5 h-5" />
          </button>
        </div>
      </div>
    </nav>
  );
}
