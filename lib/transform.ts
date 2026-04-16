import { IActivity } from '@/models/Activity';

// Translates raw DB documents into structured Radar points
export function getCategoryStats(activities: any[]) {
  const stats: Record<string, number> = { ui: 0, logic: 0, backend: 0, perf: 0, infra: 0 };
  
  activities.forEach(a => {
    stats[a.type] = (stats[a.type] || 0) + a.hours;
  });
  
  // Isolate highest ranking skill
  const topSkillEntry = Object.entries(stats).sort((a,b) => b[1] - a[1])[0];
  const maxHoursBase = topSkillEntry && topSkillEntry[1] > 0 ? topSkillEntry[1] : 50; 

  const radarMap: Record<string, number> = {
    'UI/UX': stats['ui'] || 0,
    'Core Logic': stats['logic'] || 0,
    'Backend': stats['backend'] || 0,
    'Perf/Opt': stats['perf'] || 0,
    'Infra': stats['infra'] || 0,
  };
  
  const radarData = Object.keys(radarMap).map(key => ({
    subject: key.toUpperCase(),
    // Base 0-100 normalization
    score: radarMap[key] === 0 ? 0 : Math.min(100, Math.max(10, Math.round((radarMap[key] / maxHoursBase) * 100))),
    fullMark: 100
  }));

  const topSkillMap: Record<string, string> = { ui: 'Frontend', logic: 'DSA/Logic', backend: 'Backend', perf: 'Optimizations', infra: 'DevOps' };
  const topSkillLabel = topSkillEntry && stats[topSkillEntry[0]] > 0 ? topSkillMap[topSkillEntry[0]] || topSkillEntry[0] : 'N/A';

  return { radarData, skillCount: stats, topSkillLabel };
}

// Translates raw DB documents into exactly trailing 7-day bar chart velocity
export function getWeeklyActivity(activities: any[]) {
  const weeklyData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    return { name: d.toLocaleDateString('en-US', { weekday: 'short' }), hours: 0, rawDate: d.toDateString() };
  });
  
  activities.forEach(act => {
    const actDateStr = new Date(act.date).toDateString();
    const target = weeklyData.find(d => d.rawDate === actDateStr);
    if (target) target.hours += act.hours;
  });

  return weeklyData;
}

// Translates raw DB documents into 12-week GitHub style matrix arrays
export function getHeatmapData(activities: any[]) {
  const heatmapData = Array.from({ length: 12 }, () => Array(7).fill(0));
  const today = new Date();
  
  activities.forEach(act => {
    const actDate = new Date(act.date);
    const diffTime = Math.abs(today.getTime() - actDate.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays <= 84) { 
      const weekIndex = 11 - Math.floor(diffDays / 7);
      const dayIndex = actDate.getDay(); // Sunday = 0
      if (weekIndex >= 0 && weekIndex < 12) {
        heatmapData[weekIndex][dayIndex] += 1;
        if (heatmapData[weekIndex][dayIndex] > 5) heatmapData[weekIndex][dayIndex] = 5;
      }
    }
  });
  
  return heatmapData;
}

// Compute 'Duolingo-style' Streaks for Gamification Feedback
export function getStreakStats(activities: any[]) {
  if (!activities || activities.length === 0) return { currentStreak: 0, longestStreak: 0 };

  // Normalize dates to midnight to isolate raw Days
  const uniqueDatesStr = [...new Set(activities.map(a => {
    const d = new Date(a.date);
    return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
  }))];

  const sortedDates = uniqueDatesStr
    .map(dateStr => {
      const parts = dateStr.split('-');
      return new Date(parseInt(parts[0]), parseInt(parts[1]), parseInt(parts[2]));
    })
    .sort((a, b) => a.getTime() - b.getTime());

  let longestStreak = 1;
  let currentStreak = 1;
  
  let tempStreak = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    const diffTime = sortedDates[i].getTime() - sortedDates[i-1].getTime();
    const diffDays = Math.round(diffTime / (1000 * 3600 * 24));

    if (diffDays === 1) {
      tempStreak += 1;
    } else if (diffDays > 1) {
      if (tempStreak > longestStreak) longestStreak = tempStreak;
      tempStreak = 1; // Reset
    }
  }
  if (tempStreak > longestStreak) longestStreak = tempStreak;

  // Determine if the current streak is actively running (logged today or yesterday)
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);
  
  const todayStr = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
  const yesterdayStr = `${yesterday.getFullYear()}-${yesterday.getMonth()}-${yesterday.getDate()}`;
  
  const lastLoggedStr = uniqueDatesStr[uniqueDatesStr.length - 1]; // Because we pushed them in desc by DB usually? No, Set maps first insertion.
  // Wait, uniqueDatesStr is not sorted natively. Use the last of sortedDates:
  const actualLastDate = sortedDates[sortedDates.length - 1];
  const lastLoggedComputedStr = `${actualLastDate.getFullYear()}-${actualLastDate.getMonth()}-${actualLastDate.getDate()}`;

  if (lastLoggedComputedStr === todayStr || lastLoggedComputedStr === yesterdayStr) {
     currentStreak = tempStreak; // It's still active!
  } else {
     currentStreak = 0; // Streak broken
  }

  return { currentStreak, longestStreak };
}
