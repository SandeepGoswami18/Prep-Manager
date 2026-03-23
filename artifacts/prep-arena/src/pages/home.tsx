import { Link } from "wouter";
import { motion } from "framer-motion";
import { Code2, Zap, Brain, Trophy, ChevronRight, Play } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar />
      
      {/* Background Image Layer */}
      <div className="absolute inset-0 z-[-1] opacity-40 mix-blend-screen pointer-events-none">
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Abstract dark glowing background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/10 via-background/80 to-background" />
      </div>

      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8">
            <Zap className="w-4 h-4" />
            <span>The next generation of DSA learning</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Master Algorithms with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent glow-text">
              Visual Intelligence
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Stop guessing how code executes. Watch data structures come to life with interactive, step-by-step animations, Hinglish explanations, and side-by-side comparisons.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/visualize" 
              className="px-8 py-4 rounded-xl font-bold text-lg bg-primary text-primary-foreground shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <Play className="w-5 h-5 fill-current" />
              Start Visualizing
            </Link>
            <Link 
              href="/practice" 
              className="px-8 py-4 rounded-xl font-bold text-lg bg-secondary text-foreground border border-white/10 hover:bg-white/5 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              Practice Problems
              <ChevronRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32 max-w-6xl w-full"
        >
          <FeatureCard 
            icon={Code2}
            title="Interactive Execution"
            description="Write your own input arrays or graphs and watch the algorithm process them step-by-step with real-time variable tracking."
          />
          <FeatureCard 
            icon={Brain}
            title="Hinglish AI Explanations"
            description="Stuck on a complex step? Get instant, easy-to-understand explanations in mixed Hindi and English context."
          />
          <FeatureCard 
            icon={Trophy}
            title="Gamified Learning"
            description="Earn XP, build your daily streak, and level up as you conquer new data structures and complex algorithms."
          />
        </motion.div>
      </main>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
  return (
    <div className="glass-panel p-8 rounded-2xl text-left hover:border-primary/30 transition-colors group">
      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-primary" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}
