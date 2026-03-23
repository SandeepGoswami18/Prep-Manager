import { Play, Pause, Square, SkipBack, SkipForward, RotateCcw, Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SimState } from "@/hooks/use-local-simulation";

interface PlaybackControlsProps {
  playbackState: SimState;
  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onNext: () => void;
  onPrev: () => void;
  onRandomize: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  currentStep: number;
  totalSteps: number;
}

export function PlaybackControls({
  playbackState, onPlay, onPause, onReset, onNext, onPrev, onRandomize, speed, onSpeedChange, currentStep, totalSteps
}: PlaybackControlsProps) {
  
  const isPlaying = playbackState === 'playing';
  const isFinished = playbackState === 'finished';

  return (
    <div className="flex flex-col gap-4 p-4 glass-panel rounded-2xl w-full">
      {/* Progress Bar */}
      <div className="flex items-center gap-3 w-full">
        <span className="text-xs font-mono text-muted-foreground w-12 text-right">
          {currentStep}/{totalSteps > 0 ? totalSteps - 1 : 0}
        </span>
        <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden relative">
          <div 
            className="absolute top-0 left-0 h-full bg-primary glow-primary transition-all duration-300 ease-out"
            style={{ width: `${totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0}%` }}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Main Controls */}
        <div className="flex items-center gap-2">
          <button 
            onClick={onReset}
            className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
          
          <button 
            onClick={onPrev}
            disabled={currentStep === 0 || isPlaying}
            className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
          >
            <SkipBack className="w-5 h-5" />
          </button>

          <button 
            onClick={isPlaying ? onPause : (isFinished ? onReset : onPlay)}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:-translate-y-0.5 transition-all"
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : (isFinished ? <RotateCcw className="w-6 h-6" /> : <Play className="w-6 h-6 fill-current ml-1" />)}
          </button>

          <button 
            onClick={onNext}
            disabled={isFinished || isPlaying}
            className="p-2 rounded-lg hover:bg-white/5 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-30"
          >
            <SkipForward className="w-5 h-5" />
          </button>
        </div>

        {/* Utilities */}
        <div className="flex items-center gap-4 border-l border-white/10 pl-4">
          <button 
            onClick={onRandomize}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-secondary/50 hover:bg-secondary text-sm font-medium transition-colors border border-white/5"
          >
            <Shuffle className="w-4 h-4" />
            <span className="hidden sm:inline">Randomize</span>
          </button>

          <div className="flex items-center gap-2 bg-secondary/30 rounded-lg p-1 border border-white/5">
            {[0.5, 1, 2, 4].map((s) => (
              <button
                key={s}
                onClick={() => onSpeedChange(s)}
                className={cn(
                  "px-2 py-1 rounded text-xs font-mono transition-colors",
                  speed === s ? "bg-primary/20 text-primary glow-text" : "text-muted-foreground hover:text-foreground"
                )}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
