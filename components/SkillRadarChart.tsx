"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

export type SkillData = {
  subject: string;
  score: number;
  fullMark: number;
};

export default function SkillRadarChart({ data }: { data: SkillData[] }) {
  return (
    <div className="w-full h-full min-h-[300px] flex flex-col relative">
      {/* Decorative gradient blur behind chart */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-primary/10 blur-[50px] rounded-full pointer-events-none"></div>

      <div className="flex-1 w-full relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
            <PolarGrid stroke="#2C2D2A" />
            <PolarAngleAxis 
              dataKey="subject" 
              tick={{ fill: '#A3A3A3', fontSize: 10, fontWeight: 700, letterSpacing: '0.05em' }} 
            />
            <PolarRadiusAxis 
              angle={30} 
              domain={[0, 100]} 
              tick={false} 
              axisLine={false} 
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#181917', 
                borderColor: '#2C2D2A',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: 'bold',
                color: '#FAFAFA'
              }}
              itemStyle={{ color: '#D4FF00' }}
            />
            <Radar
              name="Skill Level"
              dataKey="score"
              stroke="#D4FF00"
              fill="#D4FF00"
              fillOpacity={0.15}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
