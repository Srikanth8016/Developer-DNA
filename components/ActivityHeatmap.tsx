"use client";

export default function ActivityHeatmap({ weeksData }: { weeksData: number[][] }) {
  // Use passed database weeks data, fallback to empty grid if missing
  const weeks = weeksData && weeksData.length > 0 ? weeksData : Array.from({ length: 12 }, () => 
    Array.from({ length: 7 }, () => 0)
  );

  const getIntensityClass = (level: number) => {
    switch(level) {
      case 0: return 'bg-[#151615] border-white/5';
      case 1: return 'bg-primary/10 border-primary/20';
      case 2: return 'bg-primary/25 border-primary/30';
      case 3: return 'bg-primary/40 border-primary/40 shadow-glow';
      case 4: return 'bg-primary/70 border-primary/60 shadow-glow animate-pulse-slow';
      case 5: return 'bg-primary border-primary shadow-[0_0_20px_rgba(212,255,0,0.6)] animate-pulse-slow';
      default: return 'bg-[#151615] border-white/5';
    }
  };

  const days = ['Mon', 'Wed', 'Fri'];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 flex gap-2 overflow-x-auto pb-2 scrollbar-none items-end">
        <div className="flex flex-col gap-[6px] justify-between h-[120px] text-[10px] text-textSecondary pr-2 pb-[14px]">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="flex flex-col gap-[6px]">
            {week.map((day, dIdx) => (
              <div 
                key={`${wIdx}-${dIdx}`} 
                className={`w-[14px] h-[14px] rounded-[3px] border transition-all duration-300 hover:scale-125 cursor-pointer ${getIntensityClass(day)}`}
                title={`${day} activities logged`}
              ></div>
            ))}
          </div>
        ))}
      </div>
      
      <div className="flex items-center justify-between text-xs text-textSecondary mt-2">
        <span>Less</span>
        <div className="flex gap-1">
          {[0, 1, 2, 3, 4].map(level => (
            <div key={level} className={`w-3 h-3 rounded-[2px] ${getIntensityClass(level)}`}></div>
          ))}
        </div>
        <span>More</span>
      </div>
    </div>
  );
}
