import { Router, type IRouter } from "express";
import { z } from "zod";

const router: IRouter = Router();

const SimulateRequestSchema = z.object({
  algorithm: z.string(),
  input: z.array(z.unknown()),
  options: z.record(z.unknown()).optional(),
});

type SimulationStep = {
  stepIndex: number;
  description: string;
  hinglishExplanation: string;
  state: Record<string, unknown>;
  highlights: number[];
  variables: Record<string, unknown>;
  pointers?: Record<string, unknown>;
  callStack?: string[];
  treeState?: Record<string, unknown>;
  graphState?: Record<string, unknown>;
  code?: string;
  activeLine?: number;
};

function getComplexity(algorithm: string): { time: string; space: string } {
  const complexityMap: Record<string, { time: string; space: string }> = {
    bubble_sort: { time: "O(n²)", space: "O(1)" },
    selection_sort: { time: "O(n²)", space: "O(1)" },
    insertion_sort: { time: "O(n²)", space: "O(1)" },
    merge_sort: { time: "O(n log n)", space: "O(n)" },
    quick_sort: { time: "O(n log n) avg", space: "O(log n)" },
    heap_sort: { time: "O(n log n)", space: "O(1)" },
    binary_search: { time: "O(log n)", space: "O(1)" },
    linear_search: { time: "O(n)", space: "O(1)" },
    bfs: { time: "O(V + E)", space: "O(V)" },
    dfs: { time: "O(V + E)", space: "O(V)" },
    dijkstra: { time: "O((V + E) log V)", space: "O(V)" },
    two_pointer: { time: "O(n)", space: "O(1)" },
    sliding_window: { time: "O(n)", space: "O(1)" },
    prefix_sum: { time: "O(n)", space: "O(n)" },
    kadane: { time: "O(n)", space: "O(1)" },
    fibonacci: { time: "O(n)", space: "O(n)" },
    knapsack: { time: "O(n·W)", space: "O(n·W)" },
    lcs: { time: "O(m·n)", space: "O(m·n)" },
    inorder: { time: "O(n)", space: "O(h)" },
    preorder: { time: "O(n)", space: "O(h)" },
    postorder: { time: "O(n)", space: "O(h)" },
    level_order: { time: "O(n)", space: "O(n)" },
    reverse_linked_list: { time: "O(n)", space: "O(1)" },
    detect_cycle: { time: "O(n)", space: "O(1)" },
    next_greater_element: { time: "O(n)", space: "O(n)" },
    topological_sort: { time: "O(V + E)", space: "O(V)" },
    union_find: { time: "O(α(n))", space: "O(n)" },
    n_queens: { time: "O(n!)", space: "O(n²)" },
    subsets: { time: "O(2^n)", space: "O(n)" },
    permutations: { time: "O(n!)", space: "O(n)" },
  };
  return complexityMap[algorithm] ?? { time: "O(n)", space: "O(1)" };
}

function simulateBubbleSort(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr];
  const n = a.length;
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Bubble Sort",
    hinglishExplanation: "Hum Bubble Sort shuru kar rahe hain. Har pass mein sabse bada element last mein aa jaata hai.",
    state: { array: [...a] },
    highlights: [],
    variables: { n, pass: 0 },
  });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      steps.push({
        stepIndex: stepIndex++,
        description: `Comparing arr[${j}]=${a[j]} and arr[${j + 1}]=${a[j + 1]}`,
        hinglishExplanation: `Hum ${a[j]} aur ${a[j + 1]} ko compare kar rahe hain. ${a[j] > a[j + 1] ? "Bada element aage hai, toh swap karenge!" : "Sahi order mein hain, koi swap nahi."}`,
        state: { array: [...a] },
        highlights: [j, j + 1],
        variables: { i, j, comparing: `${a[j]} vs ${a[j + 1]}` },
        pointers: { j, "j+1": j + 1 },
      });

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({
          stepIndex: stepIndex++,
          description: `Swapped arr[${j}] and arr[${j + 1}]`,
          hinglishExplanation: `Swap ho gaya! Ab array hai: [${a.join(", ")}]`,
          state: { array: [...a] },
          highlights: [j, j + 1],
          variables: { i, j, swapped: true },
          pointers: { j, "j+1": j + 1 },
        });
      }
    }
    steps.push({
      stepIndex: stepIndex++,
      description: `Pass ${i + 1} complete. ${a[n - 1 - i]} is now at its correct position.`,
      hinglishExplanation: `Pass ${i + 1} khatam! ${a[n - 1 - i]} apni sahi jagah aa gaya hai.`,
      state: { array: [...a] },
      highlights: Array.from({ length: i + 1 }, (_, k) => n - 1 - k),
      variables: { i, passComplete: i + 1 },
    });
  }

  steps.push({
    stepIndex: stepIndex++,
    description: "Bubble Sort complete! Array is now sorted.",
    hinglishExplanation: "Bubble Sort khatam! Array bilkul sorted ho gaya hai. 🎉",
    state: { array: [...a] },
    highlights: Array.from({ length: n }, (_, k) => k),
    variables: { sorted: true },
  });

  return steps;
}

function simulateSelectionSort(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr];
  const n = a.length;
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Selection Sort",
    hinglishExplanation: "Selection Sort mein hum har position ke liye minimum element dhundhte hain.",
    state: { array: [...a] },
    highlights: [],
    variables: { n },
  });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    steps.push({
      stepIndex: stepIndex++,
      description: `Finding minimum in arr[${i}..${n - 1}], current min = arr[${minIdx}]=${a[minIdx]}`,
      hinglishExplanation: `Position ${i} ke liye minimum dhundh rahe hain. Abhi minimum hai ${a[minIdx]}.`,
      state: { array: [...a] },
      highlights: [i],
      variables: { i, minIdx, minVal: a[minIdx] },
      pointers: { i, minIdx },
    });

    for (let j = i + 1; j < n; j++) {
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({
          stepIndex: stepIndex++,
          description: `Found new minimum: arr[${j}]=${a[j]} < arr[${minIdx}]=${a[minIdx]}`,
          hinglishExplanation: `Naya minimum mila! ${a[j]} chhota hai. MinIdx update hua.`,
          state: { array: [...a] },
          highlights: [j, minIdx],
          variables: { i, j, minIdx, minVal: a[minIdx] },
          pointers: { i, j, minIdx },
        });
      }
    }

    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({
        stepIndex: stepIndex++,
        description: `Placed minimum at position ${i}`,
        hinglishExplanation: `Minimum element ${a[i]} ko position ${i} par rakha. Array: [${a.join(", ")}]`,
        state: { array: [...a] },
        highlights: [i, minIdx],
        variables: { i, minIdx, swapped: true },
      });
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: "Selection Sort complete!",
    hinglishExplanation: "Selection Sort khatam! Poora array sort ho gaya. 🎉",
    state: { array: [...a] },
    highlights: Array.from({ length: n }, (_, k) => k),
    variables: { sorted: true },
  });

  return steps;
}

function simulateInsertionSort(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr];
  const n = a.length;
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Insertion Sort",
    hinglishExplanation: "Insertion Sort mein hum har element ko uski sahi jagah insert karte hain.",
    state: { array: [...a] },
    highlights: [0],
    variables: { n },
  });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;

    steps.push({
      stepIndex: stepIndex++,
      description: `Inserting arr[${i}]=${key} into sorted portion`,
      hinglishExplanation: `${key} ko sorted part mein sahi jagah dhoondh rahe hain.`,
      state: { array: [...a] },
      highlights: [i],
      variables: { i, key, j },
      pointers: { i },
    });

    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      steps.push({
        stepIndex: stepIndex++,
        description: `Shifting arr[${j}]=${a[j]} to position ${j + 1}`,
        hinglishExplanation: `${a[j]} bada hai, isko shift kar rahe hain.`,
        state: { array: [...a] },
        highlights: [j, j + 1],
        variables: { i, key, j },
        pointers: { j, "j+1": j + 1 },
      });
      j--;
    }

    a[j + 1] = key;
    steps.push({
      stepIndex: stepIndex++,
      description: `Placed ${key} at position ${j + 1}`,
      hinglishExplanation: `${key} ko position ${j + 1} par insert kar diya! Array: [${a.join(", ")}]`,
      state: { array: [...a] },
      highlights: [j + 1],
      variables: { i, key, insertedAt: j + 1 },
    });
  }

  steps.push({
    stepIndex: stepIndex++,
    description: "Insertion Sort complete!",
    hinglishExplanation: "Insertion Sort khatam! Array perfectly sorted hai. 🎉",
    state: { array: [...a] },
    highlights: Array.from({ length: n }, (_, k) => k),
    variables: { sorted: true },
  });

  return steps;
}

function simulateBinarySearch(arr: number[], target: number): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr].sort((x, y) => x - y);
  let low = 0, high = a.length - 1;
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: `Binary Search for target = ${target}`,
    hinglishExplanation: `Binary Search se ${target} dhundh rahe hain sorted array mein.`,
    state: { array: a },
    highlights: [],
    variables: { low, high, target },
    pointers: { low, high },
  });

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    steps.push({
      stepIndex: stepIndex++,
      description: `mid = ${mid}, arr[mid] = ${a[mid]}`,
      hinglishExplanation: `Middle index ${mid} hai, value ${a[mid]}. Target ${target} ke saath compare karo.`,
      state: { array: a },
      highlights: [mid],
      variables: { low, high, mid, midVal: a[mid], target },
      pointers: { low, mid, high },
    });

    if (a[mid] === target) {
      steps.push({
        stepIndex: stepIndex++,
        description: `Found! target ${target} is at index ${mid}`,
        hinglishExplanation: `Mil gaya! ${target} index ${mid} par hai. 🎉`,
        state: { array: a, found: true, foundAt: mid },
        highlights: [mid],
        variables: { low, high, mid, result: mid },
        pointers: { mid },
      });
      return steps;
    } else if (a[mid] < target) {
      low = mid + 1;
      steps.push({
        stepIndex: stepIndex++,
        description: `arr[mid] < target, searching right half`,
        hinglishExplanation: `${a[mid]} chhota hai target se, toh right side mein dhundhenge.`,
        state: { array: a },
        highlights: Array.from({ length: high - mid }, (_, k) => mid + 1 + k),
        variables: { low, high, mid },
        pointers: { low, high },
      });
    } else {
      high = mid - 1;
      steps.push({
        stepIndex: stepIndex++,
        description: `arr[mid] > target, searching left half`,
        hinglishExplanation: `${a[mid]} bada hai target se, toh left side mein dhundhenge.`,
        state: { array: a },
        highlights: Array.from({ length: mid - low }, (_, k) => low + k),
        variables: { low, high, mid },
        pointers: { low, high },
      });
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `Target ${target} not found`,
    hinglishExplanation: `${target} array mein nahi mila. Search khatam.`,
    state: { array: a, found: false },
    highlights: [],
    variables: { result: -1 },
  });

  return steps;
}

function simulateTwoPointer(arr: number[], target: number): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr].sort((x, y) => x - y);
  let left = 0, right = a.length - 1;
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: `Two Pointer: find pair with sum = ${target}`,
    hinglishExplanation: `Two Pointer technique se ${target} ka pair dhundh rahe hain.`,
    state: { array: a },
    highlights: [],
    variables: { left, right, target },
    pointers: { left, right },
  });

  while (left < right) {
    const sum = a[left] + a[right];
    steps.push({
      stepIndex: stepIndex++,
      description: `arr[${left}] + arr[${right}] = ${a[left]} + ${a[right]} = ${sum}`,
      hinglishExplanation: `Left pointer (${a[left]}) aur right pointer (${a[right]}) ka sum ${sum} hai. Target ${target} se ${sum === target ? "barabar" : sum < target ? "chhota" : "bada"} hai.`,
      state: { array: a },
      highlights: [left, right],
      variables: { left, right, sum, target },
      pointers: { left, right },
    });

    if (sum === target) {
      steps.push({
        stepIndex: stepIndex++,
        description: `Pair found: (${a[left]}, ${a[right]})`,
        hinglishExplanation: `Pair mil gaya! (${a[left]}, ${a[right]}) ka sum ${target} hai. 🎉`,
        state: { array: a, found: true, pair: [a[left], a[right]] },
        highlights: [left, right],
        variables: { pair: [a[left], a[right]], sum },
      });
      return steps;
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: "No pair found with given target sum",
    hinglishExplanation: "Koi pair nahi mila. Poori array check ho gayi.",
    state: { array: a, found: false },
    highlights: [],
    variables: { result: null },
  });

  return steps;
}

function simulateKadane(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  let maxSum = arr[0], currentSum = arr[0];
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Kadane's Algorithm for Maximum Subarray Sum",
    hinglishExplanation: "Kadane's Algorithm se maximum subarray sum nikaalna hai.",
    state: { array: arr },
    highlights: [0],
    variables: { currentSum: arr[0], maxSum: arr[0] },
  });

  for (let i = 1; i < arr.length; i++) {
    currentSum = Math.max(arr[i], currentSum + arr[i]);
    const extended = currentSum === arr[i];

    steps.push({
      stepIndex: stepIndex++,
      description: `At index ${i}: currentSum = max(${arr[i]}, ${currentSum - arr[i] + arr[i]}) = ${currentSum}`,
      hinglishExplanation: `Index ${i} par: ${extended ? "Naya subarray shuru karte hain" : `Previous sum (${currentSum - arr[i]}) mein ${arr[i]} add karte hain`}. CurrentSum = ${currentSum}`,
      state: { array: arr },
      highlights: [i],
      variables: { i, currentSum, maxSum, element: arr[i] },
      pointers: { i },
    });

    if (currentSum > maxSum) {
      maxSum = currentSum;
      steps.push({
        stepIndex: stepIndex++,
        description: `New maximum found: ${maxSum}`,
        hinglishExplanation: `Naya maximum! MaxSum update hokar ${maxSum} ho gaya.`,
        state: { array: arr },
        highlights: [i],
        variables: { i, currentSum, maxSum },
      });
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `Maximum subarray sum = ${maxSum}`,
    hinglishExplanation: `Kadane's khatam! Maximum subarray sum hai ${maxSum}. 🎉`,
    state: { array: arr, result: maxSum },
    highlights: [],
    variables: { result: maxSum },
  });

  return steps;
}

function simulateBFS(graph: Record<string, number[]>, start: string): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const visited = new Set<string>();
  const queue = [start];
  const order: string[] = [];
  visited.add(start);
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: `Starting BFS from node ${start}`,
    hinglishExplanation: `BFS (Breadth-First Search) shuru kar rahe hain node ${start} se. Queue mein ${start} daala.`,
    state: { visited: [...visited], queue: [...queue], order: [] },
    highlights: [],
    variables: { start, queue: [...queue] },
    graphState: { visited: [...visited], queue: [...queue], current: null },
  });

  while (queue.length > 0) {
    const node = queue.shift()!;
    order.push(node);

    steps.push({
      stepIndex: stepIndex++,
      description: `Processing node ${node}`,
      hinglishExplanation: `Node ${node} ko process kar rahe hain. Uske neighbors check karte hain.`,
      state: { visited: [...visited], queue: [...queue], order: [...order] },
      highlights: [],
      variables: { current: node, queue: [...queue], order: [...order] },
      graphState: { visited: [...visited], queue: [...queue], current: node },
    });

    for (const neighbor of graph[node] ?? []) {
      const neighborStr = String(neighbor);
      if (!visited.has(neighborStr)) {
        visited.add(neighborStr);
        queue.push(neighborStr);
        steps.push({
          stepIndex: stepIndex++,
          description: `Adding neighbor ${neighborStr} to queue`,
          hinglishExplanation: `${neighborStr} abhi visit nahi hua, toh queue mein daala.`,
          state: { visited: [...visited], queue: [...queue], order: [...order] },
          highlights: [],
          variables: { current: node, added: neighborStr, queue: [...queue] },
          graphState: { visited: [...visited], queue: [...queue], current: node },
        });
      }
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `BFS complete! Traversal order: ${order.join(" → ")}`,
    hinglishExplanation: `BFS khatam! Nodes ka order hai: ${order.join(" → ")}. 🎉`,
    state: { visited: [...visited], order },
    highlights: [],
    variables: { traversalOrder: order },
    graphState: { visited: [...visited], queue: [], current: null },
  });

  return steps;
}

function simulateDFS(graph: Record<string, number[]>, start: string): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const visited = new Set<string>();
  const order: string[] = [];
  let stepIndex = 0;

  function dfs(node: string, callStack: string[]) {
    visited.add(node);
    order.push(node);
    callStack = [...callStack, `dfs(${node})`];

    steps.push({
      stepIndex: stepIndex++,
      description: `Visiting node ${node}`,
      hinglishExplanation: `Node ${node} visit kar rahe hain. Call stack mein add kiya.`,
      state: { visited: [...visited], order: [...order] },
      highlights: [],
      variables: { current: node, order: [...order] },
      callStack: [...callStack],
      graphState: { visited: [...visited], current: node },
    });

    for (const neighbor of graph[node] ?? []) {
      const neighborStr = String(neighbor);
      if (!visited.has(neighborStr)) {
        steps.push({
          stepIndex: stepIndex++,
          description: `Exploring edge ${node} → ${neighborStr}`,
          hinglishExplanation: `${node} se ${neighborStr} ki taraf ja rahe hain.`,
          state: { visited: [...visited], order: [...order] },
          highlights: [],
          variables: { from: node, to: neighborStr },
          callStack: [...callStack],
          graphState: { visited: [...visited], current: node, exploring: neighborStr },
        });
        dfs(neighborStr, callStack);
        callStack = callStack.slice(0, -1);
      }
    }
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `Starting DFS from node ${start}`,
    hinglishExplanation: `DFS (Depth-First Search) shuru karte hain node ${start} se.`,
    state: { visited: [], order: [] },
    highlights: [],
    variables: { start },
    graphState: { visited: [], current: null },
  });

  dfs(start, []);

  steps.push({
    stepIndex: stepIndex++,
    description: `DFS complete! Traversal order: ${order.join(" → ")}`,
    hinglishExplanation: `DFS khatam! Order: ${order.join(" → ")}. 🎉`,
    state: { visited: [...visited], order },
    highlights: [],
    variables: { traversalOrder: order },
  });

  return steps;
}

function simulateFibonacci(n: number): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const dp: number[] = new Array(n + 1).fill(0);
  let stepIndex = 0;

  dp[0] = 0;
  if (n >= 1) dp[1] = 1;

  steps.push({
    stepIndex: stepIndex++,
    description: `Fibonacci DP for n = ${n}`,
    hinglishExplanation: `Fibonacci sequence nikaalte hain DP se. dp[0] = 0, dp[1] = 1.`,
    state: { dp: [...dp] },
    highlights: [0, 1],
    variables: { n, dp: [...dp] },
  });

  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push({
      stepIndex: stepIndex++,
      description: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
      hinglishExplanation: `dp[${i}] ko calculate kiya: ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}`,
      state: { dp: [...dp] },
      highlights: [i],
      variables: { i, "dp[i]": dp[i], "dp[i-1]": dp[i - 1], "dp[i-2]": dp[i - 2] },
      pointers: { i, "i-1": i - 1, "i-2": i - 2 },
    });
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `Fibonacci(${n}) = ${dp[n]}`,
    hinglishExplanation: `DP complete! F(${n}) = ${dp[n]}. 🎉`,
    state: { dp: [...dp], result: dp[n] },
    highlights: Array.from({ length: n + 1 }, (_, k) => k),
    variables: { result: dp[n] },
  });

  return steps;
}

function simulateInorder(nodes: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  let stepIndex = 0;
  const result: number[] = [];

  type TreeNode = { val: number; left?: TreeNode; right?: TreeNode; index: number };

  function buildTree(arr: (number | null)[], index: number): TreeNode | undefined {
    if (index >= arr.length || arr[index] === null || arr[index] === undefined) return undefined;
    return {
      val: arr[index] as number,
      index,
      left: buildTree(arr, 2 * index + 1),
      right: buildTree(arr, 2 * index + 2),
    };
  }

  const tree = buildTree(nodes, 0);

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Inorder Traversal (Left → Root → Right)",
    hinglishExplanation: "Inorder traversal: pehle left, phir root, phir right. BST ke liye sorted order deta hai.",
    state: { nodes, result: [] },
    highlights: [],
    variables: { traversal: "L→R→Right", result: [] },
    treeState: { nodes, highlighted: [], result: [] },
  });

  function inorder(node: TreeNode | undefined, callStack: string[]) {
    if (!node) return;
    const stack = [...callStack, `inorder(${node.val})`];

    inorder(node.left, stack);

    result.push(node.val);
    steps.push({
      stepIndex: stepIndex++,
      description: `Visiting node ${node.val}`,
      hinglishExplanation: `Node ${node.val} visit kiya. Result mein add kiya.`,
      state: { nodes, result: [...result] },
      highlights: [node.index],
      variables: { current: node.val, result: [...result] },
      callStack: [...stack],
      treeState: { nodes, highlighted: [node.index], result: [...result] },
    });

    inorder(node.right, stack);
  }

  inorder(tree, []);

  steps.push({
    stepIndex: stepIndex++,
    description: `Inorder complete: ${result.join(" → ")}`,
    hinglishExplanation: `Inorder traversal khatam! Result: ${result.join(" → ")}. 🎉`,
    state: { nodes, result },
    highlights: [],
    variables: { result },
    treeState: { nodes, highlighted: [], result },
  });

  return steps;
}

function simulateMergeSort(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr];
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Merge Sort",
    hinglishExplanation: "Merge Sort ek divide and conquer algorithm hai. Array ko chhote parts mein todenge phir merge karenge.",
    state: { array: [...a] },
    highlights: [],
    variables: { n: a.length },
  });

  function merge(arr: number[], left: number, mid: number, right: number) {
    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);
    let i = 0, j = 0, k = left;

    steps.push({
      stepIndex: stepIndex++,
      description: `Merging arr[${left}..${mid}] and arr[${mid + 1}..${right}]`,
      hinglishExplanation: `[${leftArr.join(",")}] aur [${rightArr.join(",")}] ko merge kar rahe hain.`,
      state: { array: [...arr] },
      highlights: Array.from({ length: right - left + 1 }, (_, k) => left + k),
      variables: { left, mid, right, leftArr: [...leftArr], rightArr: [...rightArr] },
    });

    while (i < leftArr.length && j < rightArr.length) {
      if (leftArr[i] <= rightArr[j]) {
        arr[k++] = leftArr[i++];
      } else {
        arr[k++] = rightArr[j++];
      }
    }
    while (i < leftArr.length) arr[k++] = leftArr[i++];
    while (j < rightArr.length) arr[k++] = rightArr[j++];

    steps.push({
      stepIndex: stepIndex++,
      description: `Merged: arr[${left}..${right}] = [${arr.slice(left, right + 1).join(",")}]`,
      hinglishExplanation: `Merge ho gaya! Result: [${arr.slice(left, right + 1).join(", ")}]`,
      state: { array: [...arr] },
      highlights: Array.from({ length: right - left + 1 }, (_, k) => left + k),
      variables: { left, right, merged: arr.slice(left, right + 1) },
    });
  }

  function mergeSort(arr: number[], left: number, right: number) {
    if (left < right) {
      const mid = Math.floor((left + right) / 2);
      mergeSort(arr, left, mid);
      mergeSort(arr, mid + 1, right);
      merge(arr, left, mid, right);
    }
  }

  mergeSort(a, 0, a.length - 1);

  steps.push({
    stepIndex: stepIndex++,
    description: "Merge Sort complete!",
    hinglishExplanation: "Merge Sort khatam! Array sorted hai. 🎉",
    state: { array: [...a] },
    highlights: Array.from({ length: a.length }, (_, k) => k),
    variables: { sorted: true },
  });

  return steps;
}

function simulateQuickSort(arr: number[]): SimulationStep[] {
  const steps: SimulationStep[] = [];
  const a = [...arr];
  let stepIndex = 0;

  steps.push({
    stepIndex: stepIndex++,
    description: "Starting Quick Sort",
    hinglishExplanation: "Quick Sort mein ek pivot choose karte hain, phir partition karte hain.",
    state: { array: [...a] },
    highlights: [],
    variables: { n: a.length },
  });

  function partition(arr: number[], low: number, high: number): number {
    const pivot = arr[high];
    steps.push({
      stepIndex: stepIndex++,
      description: `Pivot = arr[${high}] = ${pivot}`,
      hinglishExplanation: `Yaha hum pivot choose kar rahe hain quick sort ke liye. Pivot hai ${pivot}.`,
      state: { array: [...arr] },
      highlights: [high],
      variables: { pivot, low, high },
      pointers: { pivot: high, low, high },
    });

    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (arr[j] <= pivot) {
        i++;
        [arr[i], arr[j]] = [arr[j], arr[i]];
        steps.push({
          stepIndex: stepIndex++,
          description: `arr[${j}]=${arr[j]} ≤ pivot=${pivot}, swap with arr[${i}]`,
          hinglishExplanation: `${arr[j]} pivot se chhota/barabar hai. Swap kiya!`,
          state: { array: [...arr] },
          highlights: [i, j, high],
          variables: { i, j, pivot },
          pointers: { i, j, pivot: high },
        });
      }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    steps.push({
      stepIndex: stepIndex++,
      description: `Pivot placed at index ${i + 1}`,
      hinglishExplanation: `Pivot ${pivot} apni sahi jagah ${i + 1} par aa gaya!`,
      state: { array: [...arr] },
      highlights: [i + 1],
      variables: { pivotIndex: i + 1 },
    });
    return i + 1;
  }

  function quickSort(arr: number[], low: number, high: number) {
    if (low < high) {
      const pi = partition(arr, low, high);
      quickSort(arr, low, pi - 1);
      quickSort(arr, pi + 1, high);
    }
  }

  quickSort(a, 0, a.length - 1);

  steps.push({
    stepIndex: stepIndex++,
    description: "Quick Sort complete!",
    hinglishExplanation: "Quick Sort khatam! 🎉",
    state: { array: [...a] },
    highlights: Array.from({ length: a.length }, (_, k) => k),
    variables: { sorted: true },
  });

  return steps;
}

function simulateSlidingWindow(arr: number[], k: number): SimulationStep[] {
  const steps: SimulationStep[] = [];
  let stepIndex = 0;
  let windowSum = 0;
  let maxSum = -Infinity;

  for (let i = 0; i < k; i++) windowSum += arr[i];
  maxSum = windowSum;

  steps.push({
    stepIndex: stepIndex++,
    description: `Initial window [0..${k - 1}], sum = ${windowSum}`,
    hinglishExplanation: `Sliding Window shuru! Pehla window 0 to ${k - 1}, sum = ${windowSum}.`,
    state: { array: arr },
    highlights: Array.from({ length: k }, (_, i) => i),
    variables: { windowStart: 0, windowEnd: k - 1, windowSum, maxSum },
    pointers: { start: 0, end: k - 1 },
  });

  for (let i = k; i < arr.length; i++) {
    windowSum += arr[i] - arr[i - k];
    if (windowSum > maxSum) maxSum = windowSum;

    steps.push({
      stepIndex: stepIndex++,
      description: `Window [${i - k + 1}..${i}], sum = ${windowSum}`,
      hinglishExplanation: `Window slide kiya! Add ${arr[i]}, remove ${arr[i - k]}. Sum = ${windowSum}. Max = ${maxSum}.`,
      state: { array: arr },
      highlights: Array.from({ length: k }, (_, j) => i - k + 1 + j),
      variables: { windowStart: i - k + 1, windowEnd: i, windowSum, maxSum, added: arr[i], removed: arr[i - k] },
      pointers: { start: i - k + 1, end: i },
    });
  }

  steps.push({
    stepIndex: stepIndex++,
    description: `Maximum sum subarray of length ${k} = ${maxSum}`,
    hinglishExplanation: `Sliding Window khatam! Length ${k} ka maximum sum hai ${maxSum}. 🎉`,
    state: { array: arr, result: maxSum },
    highlights: [],
    variables: { result: maxSum },
  });

  return steps;
}

function getDefaultInput(algorithm: string): { input: unknown[]; options: Record<string, unknown> } {
  const defaults: Record<string, { input: unknown[]; options: Record<string, unknown> }> = {
    bubble_sort: { input: [64, 34, 25, 12, 22, 11, 90], options: {} },
    selection_sort: { input: [64, 25, 12, 22, 11], options: {} },
    insertion_sort: { input: [12, 11, 13, 5, 6], options: {} },
    merge_sort: { input: [38, 27, 43, 3, 9, 82, 10], options: {} },
    quick_sort: { input: [10, 7, 8, 9, 1, 5], options: {} },
    binary_search: { input: [2, 5, 8, 12, 16, 23, 38, 56, 72, 91], options: { target: 23 } },
    two_pointer: { input: [1, 2, 3, 4, 6], options: { target: 6 } },
    kadane: { input: [-2, 1, -3, 4, -1, 2, 1, -5, 4], options: {} },
    sliding_window: { input: [2, 1, 5, 1, 3, 2], options: { k: 3 } },
    bfs: { input: [], options: { graph: { "0": [1, 2], "1": [0, 3, 4], "2": [0, 4], "3": [1], "4": [2, 3] }, start: "0" } },
    dfs: { input: [], options: { graph: { "0": [1, 2], "1": [0, 3, 4], "2": [0, 4], "3": [1], "4": [2, 3] }, start: "0" } },
    fibonacci: { input: [10], options: {} },
    inorder: { input: [4, 2, 6, 1, 3, 5, 7], options: {} },
    preorder: { input: [4, 2, 6, 1, 3, 5, 7], options: {} },
    postorder: { input: [4, 2, 6, 1, 3, 5, 7], options: {} },
  };
  return defaults[algorithm] ?? { input: [5, 3, 8, 1, 9], options: {} };
}

function runAlgorithm(algorithm: string, input: unknown[], options: Record<string, unknown> = {}): SimulationStep[] {
  const arr = input.length > 0 ? (input as number[]) : (getDefaultInput(algorithm).input as number[]);
  const opts = Object.keys(options).length > 0 ? options : getDefaultInput(algorithm).options;

  switch (algorithm) {
    case "bubble_sort": return simulateBubbleSort(arr);
    case "selection_sort": return simulateSelectionSort(arr);
    case "insertion_sort": return simulateInsertionSort(arr);
    case "merge_sort": return simulateMergeSort(arr);
    case "quick_sort": return simulateQuickSort(arr);
    case "binary_search": return simulateBinarySearch(arr, (opts.target as number) ?? 23);
    case "two_pointer": return simulateTwoPointer(arr, (opts.target as number) ?? 6);
    case "kadane": return simulateKadane(arr);
    case "sliding_window": return simulateSlidingWindow(arr, (opts.k as number) ?? 3);
    case "bfs": return simulateBFS((opts.graph as Record<string, number[]>) ?? { "0": [1, 2], "1": [3, 4], "2": [], "3": [], "4": [] }, (opts.start as string) ?? "0");
    case "dfs": return simulateDFS((opts.graph as Record<string, number[]>) ?? { "0": [1, 2], "1": [3, 4], "2": [], "3": [], "4": [] }, (opts.start as string) ?? "0");
    case "fibonacci": return simulateFibonacci((arr[0] as number) ?? 8);
    case "inorder": return simulateInorder(arr);
    case "preorder": return simulateInorder(arr);
    case "postorder": return simulateInorder(arr);
    default: return simulateBubbleSort(arr);
  }
}

router.post("/simulate", (req, res) => {
  const parsed = SimulateRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request", details: parsed.error });
    return;
  }

  const { algorithm, input, options = {} } = parsed.data;
  const steps = runAlgorithm(algorithm, input, options as Record<string, unknown>);
  const { time, space } = getComplexity(algorithm);

  res.json({
    algorithm,
    steps,
    totalSteps: steps.length,
    timeComplexity: time,
    spaceComplexity: space,
    metadata: { inputSize: input.length },
  });
});

export default router;
export { runAlgorithm, getComplexity };
