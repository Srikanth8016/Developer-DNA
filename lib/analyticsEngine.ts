import { IActivity } from '@/models/Activity';

export type EngineInsight = {
  id: string;
  type: 'success' | 'warning' | 'info';
  title: string;
  description: string;
};

/**
 * Analytics Engine
 * Automatically applies threshold rules to raw DNA vectors to compute actionable intelligence.
 */
export function generateInsights(activities: IActivity[]): EngineInsight[] {
  const insights: EngineInsight[] = [];
  
  if (activities.length === 0) {
    insights.push({
      id: "zero-base",
      type: "info",
      title: "Initialize DNA Sequence",
      description: "You haven't logged any activities yet. Start by pulling data from GitHub or adding a manual entry."
    });
    return insights;
  }

  // 1. DATA PREP
  const now = new Date();
  const oneDayMs = 24 * 60 * 60 * 1000;
  const last7DaysLimit = now.getTime() - (7 * oneDayMs);
  const last14DaysLimit = now.getTime() - (14 * oneDayMs);

  const skillCount: Record<string, number> = {};
  const tagCount: Record<string, number> = {};
  
  let currentWeekHours = 0;
  let previousWeekHours = 0;
  const activeDaysInLastWeek = new Set<string>();

  activities.forEach(act => {
    const actDate = new Date(act.date).getTime();
    
    // Categorize
    skillCount[act.type] = (skillCount[act.type] || 0) + act.hours;
    
    // Tags for repetition detection
    if (act.tags) {
        act.tags.split(',').forEach(tag => {
            const t = tag.trim().toLowerCase();
            if (t) tagCount[t] = (tagCount[t] || 0) + 1;
        });
    }

    // Timeframe tracking
    if (actDate > last7DaysLimit) {
        currentWeekHours += act.hours;
        activeDaysInLastWeek.add(new Date(act.date).toDateString());
    } else if (actDate > last14DaysLimit) {
        previousWeekHours += act.hours;
    }
  });

  const uiHours = skillCount['ui'] || 0;
  const backendHours = skillCount['backend'] || 0;

  // 2. RULES ENGINE

  // BALANCE DETECTION
  if (backendHours > uiHours * 2.5 && backendHours > 10) {
    insights.push({
      id: "balance-backend-skew",
      type: "info",
      title: "Backend-Heavy Synthesis",
      description: "Neural balance is skewed towards server logic. Pair this with UI prototyping to maintain full-stack parity."
    });
  } else if (uiHours > backendHours * 2.5 && uiHours > 10) {
    insights.push({
      id: "balance-ui-skew",
      type: "info",
      title: "UI Design Saturation",
      description: "Interface vectors are dominating your DNA. Consider deepening your Backend/API layers this week."
    });
  }

  // INCONSISTENCY (GAP) DETECTION
  if (activeDaysInLastWeek.size < 4 && activities.length > 10) {
     insights.push({
       id: "inconsistency-low-freq",
       type: "warning",
       title: "Neural Signal Drop",
       description: `Detected high latency in coding frequency. You only logged ${activeDaysInLastWeek.size} active sessions this week. Momentum is fragile.`
     });
  }

  // GROWTH TRACKING (WEEK VS WEEK)
  if (previousWeekHours > 0) {
      const growth = ((currentWeekHours - previousWeekHours) / previousWeekHours) * 100;
      if (growth > 25) {
          insights.push({
            id: "growth-high-velocity",
            type: "success",
            title: "Performance Surge",
            description: `Velocity is up ${Math.round(growth)}% vs last week. Your developmental throughput is reaching peak efficiency.`
          });
      } else if (growth < -25) {
          insights.push({
            id: "growth-downgrade",
            type: "warning",
            title: "Throughput Degradation",
            description: `Activity volume dropped by ${Math.abs(Math.round(growth))}% compared to last segment. Check for operational bottlenecks.`
          });
      }
  }

  // REPETITION DETECTION
  const mostUsedTag = Object.entries(tagCount).sort((a,b) => b[1] - a[1])[0];
  if (mostUsedTag && mostUsedTag[1] > activities.length * 0.7 && activities.length > 5) {
      insights.push({
        id: "repetition-stagnation",
        type: "info",
        title: "Stack Stagnation",
        description: `Over 70% of your DNA fragments involve '${mostUsedTag[0].toUpperCase()}'. Consider horizontal exploration to avoid tech-debt tunnel vision.`
      });
  }

  // BURNOUT PROTECTION
  if (currentWeekHours > 50) {
    insights.push({
      id: "burnout-alert",
      type: "warning",
      title: "Critically High Load",
      description: `Logged ${currentWeekHours.toFixed(1)}H in 7 days. Sustained high-intensity neural load detected. Operational burnout is imminent.`
    });
  }

  // FALLBACK
  if (insights.length < 2 && currentWeekHours > 5) {
    insights.push({
      id: "standard-stabilization",
      type: "success",
      title: "Stable Signal",
      description: "Vector distribution and commit velocity are within nominal limits. Code DNA integrity is 100%."
    });
  }

  return insights;
}
