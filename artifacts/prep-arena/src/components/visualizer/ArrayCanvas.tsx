import { motion } from "framer-motion";
import type { ArrayStep } from "@/hooks/use-local-simulation";

interface ArrayCanvasProps {
  step: ArrayStep | null;
}

export function ArrayCanvas({ step }: ArrayCanvasProps) {
  if (!step || !step.array) return <div className="w-full h-full flex items-center justify-center text-muted-foreground">No data to visualize</div>;

  const maxVal = Math.max(...step.array, 1);
  const minVal = Math.min(...step.array, 0);
  
  return (
    <div className="w-full h-full min-h-[300px] flex items-end justify-center p-8 gap-2 overflow-x-auto">
      {step.array.map((val, idx) => {
        const isHighlighted = step.highlights.includes(idx);
        const isComparing = isHighlighted && step.isCompare;
        const isSwapping = isHighlighted && step.isSwap;
        
        // Calculate height percentage (min 10% so small values are visible)
        const heightPct = Math.max(10, ((val - minVal) / (maxVal - minVal)) * 100);
        
        // Determine color based on state
        let barColor = "from-secondary to-muted";
        let glowClass = "";
        
        if (isComparing) {
          barColor = "from-yellow-500/80 to-yellow-600/40";
          glowClass = "shadow-[0_0_15px_rgba(234,179,8,0.5)]";
        } else if (isSwapping) {
          barColor = "from-primary to-accent/50";
          glowClass = "shadow-[0_0_20px_rgba(168,85,247,0.7)]";
        } else if (step.stepIndex > 0 && step.highlights.length === step.array.length) {
          // Finished state
          barColor = "from-green-500/80 to-emerald-600/40";
          glowClass = "shadow-[0_0_15px_rgba(34,197,94,0.4)]";
        }

        // Find if any pointers point to this index
        const pointerNames = Object.entries(step.pointers)
          .filter(([_, ptrIdx]) => ptrIdx === idx)
          .map(([name]) => name);

        return (
          <div key={idx} className="flex flex-col items-center justify-end h-full">
            {/* Pointers above the bar */}
            <div className="h-12 flex flex-col justify-end pb-2">
              {pointerNames.map((name, i) => (
                <motion.div 
                  key={name}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-xs font-mono font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded border border-accent/30 mb-1"
                >
                  {name} ↓
                </motion.div>
              ))}
            </div>
            
            {/* The Bar */}
            <motion.div
              layout
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              style={{ height: `${heightPct}%` }}
              className={`w-12 sm:w-16 rounded-t-md bg-gradient-to-t border-t border-white/20 relative flex items-end justify-center pb-2 ${barColor} ${glowClass}`}
            >
              <span className="font-bold text-white/90 text-sm">{val}</span>
            </motion.div>
            
            {/* Index below the bar */}
            <div className="text-xs text-muted-foreground mt-2 font-mono">
              [{idx}]
            </div>
          </div>
        );
      })}
    </div>
  );
}
