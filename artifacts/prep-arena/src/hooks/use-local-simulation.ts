import { useState, useCallback, useRef, useEffect } from 'react';
import { generateRandomArray } from '@/lib/utils';

export type SimState = 'idle' | 'playing' | 'paused' | 'finished';

export interface BaseStep {
  stepIndex: number;
  description: string;
  activeLine: number;
  pointers: Record<string, number>;
  isSwap?: boolean;
  isCompare?: boolean;
}

export interface ArrayStep extends BaseStep {
  array: number[];
  highlights: number[]; // Indices of highlighted elements
}

// A simple client-side generator for demonstration to ensure smooth animations
export function useLocalSimulation(algorithm: string) {
  const [array, setArray] = useState<number[]>(generateRandomArray(8));
  const [steps, setSteps] = useState<ArrayStep[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [playbackState, setPlaybackState] = useState<SimState>('idle');
  const [speed, setSpeed] = useState(1);
  const timerRef = useRef<number | null>(null);

  const generateSteps = useCallback(() => {
    if (algorithm === 'bubble_sort') {
      const newSteps: ArrayStep[] = [];
      let arr = [...array];
      let stepCount = 0;
      
      newSteps.push({
        stepIndex: stepCount++,
        description: "Initial array state.",
        activeLine: 1,
        pointers: {},
        array: [...arr],
        highlights: []
      });

      for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length - i - 1; j++) {
          newSteps.push({
            stepIndex: stepCount++,
            description: `Comparing elements at index ${j} (${arr[j]}) and ${j+1} (${arr[j+1]}).`,
            activeLine: 3,
            pointers: { i, j },
            array: [...arr],
            highlights: [j, j+1],
            isCompare: true
          });

          if (arr[j] > arr[j + 1]) {
            let temp = arr[j];
            arr[j] = arr[j + 1];
            arr[j + 1] = temp;
            
            newSteps.push({
              stepIndex: stepCount++,
              description: `Swapped ${arr[j+1]} and ${arr[j]} because ${arr[j+1]} > ${arr[j]}.`,
              activeLine: 4,
              pointers: { i, j },
              array: [...arr],
              highlights: [j, j+1],
              isSwap: true
            });
          }
        }
      }
      
      newSteps.push({
        stepIndex: stepCount,
        description: "Array is fully sorted!",
        activeLine: 0,
        pointers: {},
        array: [...arr],
        highlights: arr.map((_, idx) => idx) // Highlight all
      });
      
      setSteps(newSteps);
      setCurrentStepIndex(0);
      setPlaybackState('idle');
    }
  }, [algorithm, array]);

  // Auto-generate steps when array or algo changes
  useEffect(() => {
    generateSteps();
  }, [generateSteps]);

  const play = () => setPlaybackState('playing');
  const pause = () => setPlaybackState('paused');
  const reset = () => {
    setPlaybackState('idle');
    setCurrentStepIndex(0);
  };
  const stepForward = () => setCurrentStepIndex(p => Math.min(p + 1, steps.length - 1));
  const stepBack = () => setCurrentStepIndex(p => Math.max(p - 1, 0));
  const randomize = () => {
    setArray(generateRandomArray(8));
    reset();
  };

  useEffect(() => {
    if (playbackState === 'playing') {
      timerRef.current = window.setTimeout(() => {
        setCurrentStepIndex((prev) => {
          if (prev >= steps.length - 1) {
            setPlaybackState('finished');
            return prev;
          }
          return prev + 1;
        });
      }, 1000 / speed);
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [playbackState, currentStepIndex, speed, steps.length]);

  return {
    steps,
    currentStep: steps[currentStepIndex] || null,
    currentStepIndex,
    playbackState,
    speed,
    setSpeed,
    play,
    pause,
    reset,
    stepForward,
    stepBack,
    randomize,
    totalSteps: steps.length
  };
}
