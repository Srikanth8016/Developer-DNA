import { Code2, Target, Clock, GitCommit } from 'lucide-react';

export default function DashboardLoading() {
  return (
    <main className="flex-1 container mx-auto px-4 py-8 max-w-6xl animate-pulse">
      {/* Header Skeleton */}
      <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="h-10 w-64 bg-surfaceHover rounded-xl mb-3"></div>
          <div className="h-4 w-48 bg-surfaceHover rounded-md"></div>
        </div>
        <div className="flex gap-4">
          <div className="w-32 h-12 bg-surfaceHover rounded-xl border border-border"></div>
        </div>
      </header>

      {/* Stats Row Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-panel p-4 flex flex-col gap-2 border border-border/50">
            <div className="h-4 w-24 bg-surfaceHover rounded-md mb-2"></div>
            <div className="h-8 w-16 bg-surfaceHover rounded-md"></div>
          </div>
        ))}
      </div>

      {/* Main Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Radar Chart */}
        <div className="lg:col-span-1 glass-panel p-6 flex flex-col h-[400px]">
          <div className="h-6 w-40 bg-surfaceHover rounded-md mb-6"></div>
          <div className="flex-1 bg-surfaceHover/50 rounded-full w-full aspect-square max-h-[250px] mx-auto mt-4 ring-1 ring-border opacity-50"></div>
        </div>

        {/* Heatmap */}
        <div className="lg:col-span-1 h-[400px]">
          <div className="glass-panel p-6 flex flex-col h-full">
            <div className="h-6 w-48 bg-surfaceHover rounded-md mb-8"></div>
            <div className="grid grid-cols-12 gap-1 flex-1">
               {Array.from({length: 12*7}).map((_, j) => (
                  <div key={j} className="bg-surfaceHover rounded-sm w-full h-4"></div>
               ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="lg:col-span-1 h-[400px] flex gap-4 flex-col">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex-1 bg-surfaceHover/60 rounded-xl border border-border animate-pulse p-4">
               <div className="h-4 w-32 bg-surfaceHover rounded mb-3"></div>
               <div className="h-3 w-full bg-surfaceHover rounded mb-2"></div>
               <div className="h-3 w-2/3 bg-surfaceHover rounded"></div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
