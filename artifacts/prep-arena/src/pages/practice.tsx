import { Navbar } from "@/components/layout/Navbar";
import { useGetProblems } from "@workspace/api-client-react";
import { Code2, Search, Filter } from "lucide-react";
import { Link } from "wouter";

export default function Practice() {
  const { data, isLoading } = useGetProblems();

  // Mock data if API isn't returning yet
  const mockProblems = [
    { id: "1", title: "Two Sum", difficulty: "easy", category: "Arrays", relatedAlgorithm: "hash_map" },
    { id: "2", title: "Merge Intervals", difficulty: "medium", category: "Arrays", relatedAlgorithm: "sorting" },
    { id: "3", title: "Course Schedule", difficulty: "medium", category: "Graphs", relatedAlgorithm: "topological_sort" },
    { id: "4", title: "Trapping Rain Water", difficulty: "hard", category: "Arrays", relatedAlgorithm: "two_pointer" },
  ];

  const problemsList = data?.problems || mockProblems;

  const difficultyColors: Record<string, string> = {
    easy: "text-green-400 bg-green-400/10 border-green-400/20",
    medium: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    hard: "text-red-400 bg-red-400/10 border-red-400/20"
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 py-12 w-full">
        <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 mb-10">
          <div>
            <h1 className="text-4xl font-bold flex items-center gap-3">
              <Code2 className="w-10 h-10 text-primary" />
              Practice Arena
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">Test your knowledge after visualizing algorithms.</p>
          </div>
          
          <div className="flex gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search problems..." 
                className="w-full pl-10 pr-4 py-2 bg-secondary/50 border border-white/10 rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
              />
            </div>
            <button className="px-4 py-2 bg-secondary border border-white/10 rounded-lg flex items-center gap-2 hover:bg-white/5 transition-colors">
              <Filter className="w-4 h-4" /> Filter
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="py-20 flex justify-center">
            <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
          </div>
        ) : (
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary/40 border-b border-white/5">
                  <th className="px-6 py-4 font-medium text-muted-foreground">Status</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">Title</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">Category</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">Difficulty</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {problemsList.map((prob) => (
                  <tr key={prob.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-6 py-4">
                      <div className="w-5 h-5 rounded-full border border-white/20" />
                    </td>
                    <td className="px-6 py-4 font-medium text-foreground group-hover:text-primary transition-colors">
                      {prob.title}
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded bg-secondary text-xs font-medium text-muted-foreground">
                        {prob.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded border text-xs font-semibold uppercase tracking-wider ${difficultyColors[prob.difficulty.toLowerCase()] || 'text-gray-400'}`}>
                        {prob.difficulty}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/visualize?algo=${prob.relatedAlgorithm}`}
                        className="inline-flex px-4 py-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white transition-colors text-sm font-medium"
                      >
                        Solve
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
