import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { ArrayCanvas } from "@/components/visualizer/ArrayCanvas";
import { PlaybackControls } from "@/components/visualizer/PlaybackControls";
import { useLocalSimulation } from "@/hooks/use-local-simulation";
import { useExplainAlgorithm, useUpdateProgress } from "@workspace/api-client-react";
import Editor from "@monaco-editor/react";
import { Terminal, Lightbulb, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CODE_SNIPPET = `function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`;

export default function Visualize() {
  const { toast } = useToast();
  const [algo, setAlgo] = useState("bubble_sort");
  const { 
    currentStep, 
    playbackState, 
    play, 
    pause, 
    reset, 
    stepForward, 
    stepBack, 
    randomize, 
    speed, 
    setSpeed,
    currentStepIndex,
    totalSteps
  } = useLocalSimulation(algo);

  // API Integration for explanations
  const explainMutation = useExplainAlgorithm();
  // API Integration for progress
  const progressMutation = useUpdateProgress();

  const handleGetExplanation = () => {
    if (!currentStep) return;
    explainMutation.mutate({
      data: {
        algorithm: algo,
        stepDescription: currentStep.description,
        variables: currentStep.pointers
      }
    });
  };

  // Give XP when finished
  if (playbackState === 'finished' && !progressMutation.isPending && !progressMutation.isSuccess && totalSteps > 0) {
    progressMutation.mutate({
      data: { algorithm: algo, xpEarned: 10 }
    }, {
      onSuccess: () => {
        toast({
          title: "Algorithm Completed!",
          description: "+10 XP added to your profile.",
        });
      }
    });
  }

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Navbar />
      
      <div className="flex-1 flex flex-col lg:flex-row gap-4 p-4 min-h-0">
        {/* LEFT PANEL: Code & Info */}
        <div className="w-full lg:w-1/3 flex flex-col gap-4 min-h-0">
          <div className="glass-panel rounded-2xl overflow-hidden flex flex-col flex-1 border border-white/10">
            <div className="bg-secondary/50 p-3 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-primary" />
                <span className="font-mono text-sm font-semibold">Algorithm Code</span>
              </div>
              <select 
                value={algo}
                onChange={(e) => setAlgo(e.target.value)}
                className="bg-background border border-white/10 rounded px-2 py-1 text-xs outline-none focus:border-primary"
              >
                <option value="bubble_sort">Bubble Sort</option>
                <option value="selection_sort">Selection Sort (Soon)</option>
              </select>
            </div>
            <div className="flex-1 relative">
              <Editor
                height="100%"
                defaultLanguage="javascript"
                theme="vs-dark"
                value={CODE_SNIPPET}
                options={{
                  minimap: { enabled: false },
                  fontSize: 14,
                  fontFamily: 'var(--font-mono)',
                  readOnly: true,
                  padding: { top: 16 },
                  scrollBeyondLastLine: false,
                }}
              />
              {/* Highlight Overlay Hack (since proper Monaco decorations are complex for one file) */}
              {currentStep && currentStep.activeLine > 0 && (
                <div 
                  className="absolute left-0 w-full bg-primary/20 pointer-events-none transition-all duration-200 border-l-2 border-primary"
                  style={{ 
                    top: `${16 + (currentStep.activeLine - 1) * 21}px`, 
                    height: '21px',
                    zIndex: 10
                  }}
                />
              )}
            </div>
          </div>

          {/* Explanation Panel */}
          <div className="glass-panel rounded-2xl p-4 h-48 flex flex-col border border-white/10">
             <div className="flex items-center justify-between mb-2">
               <h3 className="font-bold flex items-center gap-2">
                 <Lightbulb className="w-4 h-4 text-yellow-500" />
                 Current Step
               </h3>
               <button 
                 onClick={handleGetExplanation}
                 disabled={explainMutation.isPending || !currentStep}
                 className="text-xs bg-primary/20 text-primary hover:bg-primary/30 px-2 py-1 rounded transition-colors"
               >
                 {explainMutation.isPending ? "Thinking..." : "Explain in Hinglish"}
               </button>
             </div>
             
             <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
               <p className="text-foreground text-sm leading-relaxed mb-4">
                 {currentStep?.description || "Press play to start visualization."}
               </p>
               
               {explainMutation.data && (
                 <div className="p-3 bg-secondary/30 rounded-lg border border-primary/20 relative mt-2">
                   <div className="absolute -top-2 left-4 px-1 bg-card text-[10px] text-primary uppercase font-bold tracking-wider">AI Explanation</div>
                   <p className="text-sm text-muted-foreground italic">
                     "{explainMutation.data.hinglish}"
                   </p>
                 </div>
               )}
             </div>
          </div>
        </div>

        {/* RIGHT PANEL: Visualization & Controls */}
        <div className="w-full lg:w-2/3 flex flex-col gap-4 min-h-0">
          <div className="glass-panel rounded-2xl flex-1 flex flex-col relative overflow-hidden border border-white/10">
            {/* Abstract bg image slightly visible */}
            <div className="absolute inset-0 opacity-5 pointer-events-none flex items-center justify-center">
              <img src={`${import.meta.env.BASE_URL}images/algo-abstract.png`} alt="" className="w-96 h-96 object-contain mix-blend-screen" />
            </div>
            
            <div className="p-4 border-b border-white/5 flex justify-between items-center bg-secondary/30 z-10">
              <h2 className="font-bold text-lg">Memory State Canvas</h2>
              {playbackState === 'finished' && (
                <span className="flex items-center gap-1 text-green-400 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4" /> Sorted
                </span>
              )}
            </div>
            
            <div className="flex-1 relative z-10">
              <ArrayCanvas step={currentStep} />
            </div>
          </div>

          <div className="mt-auto">
            <PlaybackControls 
              playbackState={playbackState}
              onPlay={play}
              onPause={pause}
              onReset={reset}
              onNext={stepForward}
              onPrev={stepBack}
              onRandomize={randomize}
              speed={speed}
              onSpeedChange={setSpeed}
              currentStep={currentStepIndex}
              totalSteps={totalSteps}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
