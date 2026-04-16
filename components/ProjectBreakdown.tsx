"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

type ProjectStat = {
  name: string;
  value: number;
};

export default function ProjectBreakdown({ data }: { data: ProjectStat[] }) {
  if (!data || data.length === 0) {
      return (
          <div className="flex flex-col items-center justify-center h-full text-[10px] text-textSecondary uppercase tracking-widest opacity-40">
              No project clusters found.
          </div>
      );
  }

  const COLORS = ['#D4FF00', '#D4FF00bb', '#D4FF0088', '#D4FF0044', '#D4FF0022'];

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
              animationBegin={0}
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ backgroundColor: '#151615', border: '1px solid #D4FF0022', borderRadius: '4px', fontSize: '10px' }}
              itemStyle={{ color: '#F3F4F6', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', fontWeight: 'bold' }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-2 mt-4">
         {data.slice(0, 3).map((item, idx) => (
            <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                   <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></div>
                   <span className="text-[10px] font-black uppercase tracking-tight text-textPrimary truncate max-w-[120px]">{item.name}</span>
                </div>
                <span className="text-[10px] font-mono text-textSecondary">{item.value.toFixed(1)}H</span>
            </div>
         ))}
      </div>
    </div>
  );
}
