import { Navbar } from "@/components/layout/Navbar";
import { useGetProgress } from "@workspace/api-client-react";
import { Trophy, Flame, Star, Award } from "lucide-react";
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Progress() {
  const { data, isLoading } = useGetProgress();

  // Mock data fallback
  const progress = data || {
    xp: 450,
    level: 4,
    streak: 7,
    completedAlgorithms: ["bubble_sort", "binary_search", "bfs"],
  };

  const nextLevelXp = progress.level * 200;
  const xpPercentage = (progress.xp / nextLevelXp) * 100;

  const activityData = [
    { name: "Mon", xp: 20 },
    { name: "Tue", xp: 50 },
    { name: "Wed", xp: 30 },
    { name: "Thu", xp: 0 },
    { name: "Fri", xp: 80 },
    { name: "Sat", xp: 120 },
    { name: "Sun", xp: progress.xp % 100 }, // mock current
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-4 py-12 w-full flex-1">
        <h1 className="text-3xl font-bold mb-8 flex items-center gap-3">
          <Trophy className="w-8 h-8 text-yellow-400" />
          Your Journey
        </h1>

        {isLoading ? (
           <div className="py-20 flex justify-center"><div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" /></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Main Stats Card */}
            <div className="md:col-span-2 glass-panel rounded-3xl p-8 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/20 blur-3xl rounded-full" />
              
              <div className="flex items-center gap-6 mb-8">
                <div className="w-24 h-24 rounded-full border-4 border-primary p-1 relative">
                  <div className="w-full h-full rounded-full bg-secondary flex items-center justify-center">
                    <span className="text-3xl font-bold text-foreground">{progress.level}</span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded-md shadow-lg transform rotate-12">
                    LVL
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold mb-1">Algorithm Initiate</h2>
                  <p className="text-muted-foreground">Keep visualizing to reach "Data Master"</p>
                </div>
              </div>

              <div className="mb-4 flex justify-between text-sm font-medium">
                <span className="text-accent">{progress.xp} XP</span>
                <span className="text-muted-foreground">{nextLevelXp} XP to next level</span>
              </div>
              <div className="w-full h-4 bg-secondary rounded-full overflow-hidden shadow-inner">
                <div 
                  className="h-full bg-gradient-to-r from-primary to-accent relative"
                  style={{ width: `${xpPercentage}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>
            </div>

            {/* Streak Card */}
            <div className="glass-panel rounded-3xl p-8 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-orange-500/10 flex items-center justify-center mb-4">
                <Flame className="w-10 h-10 text-orange-500 fill-orange-500/50" />
              </div>
              <h3 className="text-4xl font-bold text-foreground mb-1">{progress.streak}</h3>
              <p className="text-muted-foreground font-medium uppercase tracking-widest text-sm">Day Streak</p>
            </div>

            {/* Chart Card */}
            <div className="md:col-span-2 glass-panel rounded-3xl p-8">
              <h3 className="font-bold text-lg mb-6">XP History</h3>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={activityData}>
                    <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }}
                      itemStyle={{ color: 'hsl(var(--primary))' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="xp" 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      dot={{ fill: 'hsl(var(--primary))', strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, fill: 'hsl(var(--accent))' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Badges Card */}
            <div className="glass-panel rounded-3xl p-8">
              <h3 className="font-bold text-lg mb-6">Mastery Badges</h3>
              <div className="flex flex-col gap-4">
                {progress.completedAlgorithms.map((algo, i) => (
                  <div key={algo} className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50 border border-white/5">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <Star className="w-5 h-5 text-primary fill-primary/50" />
                    </div>
                    <div>
                      <p className="font-bold capitalize">{algo.replace('_', ' ')}</p>
                      <p className="text-xs text-muted-foreground">Visualization Mastered</p>
                    </div>
                  </div>
                ))}
                {progress.completedAlgorithms.length === 0 && (
                   <div className="text-center p-4 border border-dashed border-white/10 rounded-xl text-muted-foreground">
                      Complete visualizations to earn badges.
                   </div>
                )}
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
