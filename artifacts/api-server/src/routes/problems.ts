import { Router, type IRouter } from "express";

const router: IRouter = Router();

const problems = [
  {
    id: "1",
    title: "Two Sum",
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    difficulty: "easy",
    category: "Arrays",
    examples: [{ input: "[2,7,11,15], target=9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" }],
    hints: ["Try using a hash map", "O(n) solution exists"],
    relatedAlgorithm: "two_pointer",
  },
  {
    id: "2",
    title: "Maximum Subarray",
    description: "Given an integer array nums, find the subarray with the largest sum, and return its sum.",
    difficulty: "medium",
    category: "Arrays",
    examples: [{ input: "[-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] has the largest sum = 6" }],
    hints: ["Use Kadane's algorithm", "Think about when to start a new subarray"],
    relatedAlgorithm: "kadane",
  },
  {
    id: "3",
    title: "Binary Search",
    description: "Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.",
    difficulty: "easy",
    category: "Searching",
    examples: [{ input: "[-1,0,3,5,9,12], target=9", output: "4", explanation: "9 exists in nums and its index is 4" }],
    hints: ["Use left, right, mid pointers", "Halve the search space each time"],
    relatedAlgorithm: "binary_search",
  },
  {
    id: "4",
    title: "Number of Islands",
    description: "Given an m x n 2D binary grid which represents a map of '1's (land) and '0's (water), return the number of islands.",
    difficulty: "medium",
    category: "Graphs",
    examples: [{ input: '11110\n11010\n11000\n00000', output: "1", explanation: "All the 1s are connected" }],
    hints: ["Use BFS or DFS", "Mark visited cells"],
    relatedAlgorithm: "bfs",
  },
  {
    id: "5",
    title: "Climbing Stairs",
    description: "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    difficulty: "easy",
    category: "Dynamic Programming",
    examples: [{ input: "n=3", output: "3", explanation: "1+1+1, 1+2, 2+1" }],
    hints: ["This is Fibonacci!", "dp[i] = dp[i-1] + dp[i-2]"],
    relatedAlgorithm: "fibonacci",
  },
  {
    id: "6",
    title: "Valid Parentheses",
    description: "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    difficulty: "easy",
    category: "Stack & Queue",
    examples: [{ input: '"()[]{}"', output: "true", explanation: "All brackets are matched" }],
    hints: ["Use a stack", "Push opening brackets, pop for closing"],
    relatedAlgorithm: "stack",
  },
  {
    id: "7",
    title: "Longest Common Subsequence",
    description: "Given two strings text1 and text2, return the length of their longest common subsequence.",
    difficulty: "medium",
    category: "Dynamic Programming",
    examples: [{ input: 'text1="abcde", text2="ace"', output: "3", explanation: 'The LCS is "ace"' }],
    hints: ["Use 2D DP table", "dp[i][j] = length of LCS of text1[0..i] and text2[0..j]"],
    relatedAlgorithm: "lcs",
  },
  {
    id: "8",
    title: "Merge Sort an Array",
    description: "Given an array, sort it using merge sort algorithm.",
    difficulty: "medium",
    category: "Sorting",
    examples: [{ input: "[38,27,43,3,9,82,10]", output: "[3,9,10,27,38,43,82]", explanation: "Sorted using merge sort" }],
    hints: ["Divide the array in half", "Recursively sort and merge"],
    relatedAlgorithm: "merge_sort",
  },
  {
    id: "9",
    title: "Binary Tree Inorder Traversal",
    description: "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
    difficulty: "easy",
    category: "Trees",
    examples: [{ input: "root=[1,null,2,3]", output: "[1,3,2]", explanation: "Inorder: Left, Root, Right" }],
    hints: ["Use recursion or a stack", "Left → Root → Right"],
    relatedAlgorithm: "inorder",
  },
  {
    id: "10",
    title: "N-Queens",
    description: "Place n queens on an n×n chessboard so that no two queens attack each other.",
    difficulty: "hard",
    category: "Backtracking",
    examples: [{ input: "n=4", output: "[['.Q..','...Q','Q...','..Q.'],['..Q.','Q...','...Q','.Q..']]", explanation: "Two valid configurations" }],
    hints: ["Use backtracking", "Check column, diagonal, anti-diagonal"],
    relatedAlgorithm: "n_queens",
  },
  {
    id: "11",
    title: "Container With Most Water",
    description: "Find two lines that together with the x-axis form a container that holds the most water.",
    difficulty: "medium",
    category: "Arrays",
    examples: [{ input: "[1,8,6,2,5,4,8,3,7]", output: "49", explanation: "Lines at index 1 and 8 hold 49 units" }],
    hints: ["Use two pointers", "Move the pointer with smaller height"],
    relatedAlgorithm: "two_pointer",
  },
  {
    id: "12",
    title: "Quick Sort",
    description: "Sort an array using the quick sort algorithm.",
    difficulty: "medium",
    category: "Sorting",
    examples: [{ input: "[10,7,8,9,1,5]", output: "[1,5,7,8,9,10]", explanation: "Sorted using quick sort" }],
    hints: ["Choose a pivot", "Partition around pivot and recurse"],
    relatedAlgorithm: "quick_sort",
  },
];

router.get("/problems", (req, res) => {
  const { category, difficulty } = req.query;
  
  let filtered = problems;
  if (category && typeof category === "string") {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  if (difficulty && typeof difficulty === "string") {
    filtered = filtered.filter(p => p.difficulty === difficulty.toLowerCase());
  }

  res.json({
    problems: filtered,
    total: filtered.length,
  });
});

export default router;
