export default function AnalyticsLoading() {
  return (
    <main className="flex-1 container mx-auto px-4 py-8 max-w-7xl animate-pulse">
      <header className="mb-10 text-center space-y-4">
        <div className="h-12 w-64 bg-surfaceHover rounded-xl mx-auto mb-4"></div>
        <div className="h-4 w-96 bg-surfaceHover rounded-md mx-auto"></div>
      </header>

      {/* Highlights Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-panel p-6 border-l-4 border-l-surfaceHover flex gap-4">
            <div className="w-12 h-12 bg-surfaceHover rounded-full shrink-0"></div>
            <div className="flex-1 space-y-3 mt-1">
              <div className="h-3 w-24 bg-surfaceHover rounded-sm"></div>
              <div className="h-6 w-20 bg-surfaceHover rounded-md"></div>
              <div className="h-3 w-32 bg-surfaceHover rounded-sm"></div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Grid Skeleton */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mb-8">
        <div className="glass-panel p-6 flex flex-col h-[450px]">
          <div className="h-6 w-64 bg-surfaceHover rounded-md mb-6"></div>
          <div className="flex-1 w-full bg-surfaceHover/30 rounded-xl border border-border relative overflow-hidden">
             <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-surfaceHover/50 to-transparent"></div>
          </div>
        </div>

        <div className="glass-panel p-6 flex flex-col h-[450px]">
            <div className="h-6 w-48 bg-surfaceHover rounded-md mb-6"></div>
            <div className="flex-1 w-full bg-surfaceHover/30 rounded-full max-w-[300px] max-h-[300px] mx-auto mt-6 border border-border"></div>
        </div>
      </div>
    </main>
  );
}
