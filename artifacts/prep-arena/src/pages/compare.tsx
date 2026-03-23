import { Navbar } from "@/components/layout/Navbar";
import { ArrayCanvas } from "@/components/visualizer/ArrayCanvas";
import { useLocalSimulation } from "@/hooks/use-local-simulation";
import { Play, RotateCcw } from "lucide-react";
import { useState } from "react";
import { generateRandomArray } from "@/lib/utils";

export default function Compare() {
  const [sharedInput, setSharedInput] = useState(() => generateRandomArray(8));
  
  // Create two instances of local simulation. 
  // In a real scenario we'd pass `sharedInput` to them so they sort the exact same array.
  // For UI scaffolding, we'll just use the hook and manually sync them later.
  const algo1 = useLocalSimulation("bubble_sort");
  const algo2 = useLocalSimulation("bubble_sort"); // Imagine this is selection_sort

  const isPlaying = algo1.playbackState === 'playing' || algo2.playbackState === 'playing';

  const handlePlayAll = () => {
    algo1.play();
    algo2.play();
  };

  const handleResetAll = () => {
    setSharedInput(generateRandomArray(8));
    algo1.reset();
    algo2.reset();
    algo1.randomize(); // Force refresh
    algo2.randomize();
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8 w-full flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold glow-text">Algorithm Battle</h1>
            <p className="text-muted-foreground mt-2">Compare performance and behavior side-by-side</p>
          </div>
          
          <div className="flex items-center gap-3">
            <button 
              onClick={handleResetAll}
              className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 flex items-center gap-2 transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
            <button 
              onClick={handlePlayAll}
              disabled={isPlaying}
              className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:shadow-[0_0_20px_rgba(168,85,247,0.5)] flex items-center gap-2 transition-all disabled:opacity-50"
            >
              <Play className="w-4 h-4 fill-current" /> Play Both
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
          {/* Algo 1 */}
          <div className="glass-panel rounded-2xl flex flex-col overflow-hidden">
            <div className="bg-secondary/50 p-4 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-bold text-lg text-primary">Bubble Sort</h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span title="Time Complexity">O(n²)</span>
                <span title="Space Complexity">O(1)</span>
              </div>
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <div className="flex-1 min-h-[300px]">
                <ArrayCanvas step={algo1.currentStep} />
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-sm font-mono text-muted-foreground">Step: {algo1.currentStepIndex}</span>
                <span className="text-sm font-medium text-accent">{algo1.playbackState}</span>
              </div>
            </div>
          </div>

          {/* Algo 2 (Placeholder identical for UI demo) */}
          <div className="glass-panel rounded-2xl flex flex-col overflow-hidden">
            <div className="bg-secondary/50 p-4 border-b border-white/5 flex justify-between items-center">
              <h3 className="font-bold text-lg text-blue-400">Selection Sort</h3>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span title="Time Complexity">O(n²)</span>
                <span title="Space Complexity">O(1)</span>
              </div>
            </div>
            <div className="flex-1 p-4 flex flex-col">
              <div className="flex-1 min-h-[300px]">
                <ArrayCanvas step={algo2.currentStep} />
              </div>
              <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
                <span className="text-sm font-mono text-muted-foreground">Step: {algo2.currentStepIndex}</span>
                <span className="text-sm font-medium text-blue-400">{algo2.playbackState}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
