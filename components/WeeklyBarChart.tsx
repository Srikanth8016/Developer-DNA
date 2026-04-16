"use client";

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';

type WeeklyData = {
  name: string;
  hours: number;
};

export default function WeeklyBarChart({ data }: { data: WeeklyData[] }) {
  return (
    <div className="w-full h-full min-h-[250px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#2C2D2A" />
          <XAxis 
            dataKey="name" 
            stroke="#A3A3A3" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            dy={10}
          />
          <YAxis 
            stroke="#A3A3A3" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
          />
          <Tooltip 
            cursor={{ fill: '#D4FF00', opacity: 0.05 }} 
            contentStyle={{ backgroundColor: '#181917', borderColor: '#2C2D2A', borderRadius: '4px', fontSize: '10px', color: '#FAFAFA' }}
            formatter={(value: number) => [`${value.toFixed(1)}H`, 'Telemetry Output']}
          />
          <Bar dataKey="hours" radius={[2, 2, 0, 0]} barSize={24}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.hours > 0 ? '#D4FF00' : '#2C2D2A'} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
