"use client";

import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip } from 'recharts';

type TrajectoryData = {
  name: string;
  ui: number;
  logic: number;
  backend: number;
};

export default function CumulativeGrowthChart({ data }: { data: TrajectoryData[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#D4FF00" stopOpacity={0.3}/>
            <stop offset="95%" stopColor="#D4FF00" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorGray" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#FFFFFF" stopOpacity={0.1}/>
            <stop offset="95%" stopColor="#FFFFFF" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
        <XAxis dataKey="name" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} dy={10} tick={{fontWeight: 'bold', fontFamily: 'monospace'}} />
        <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} tick={{fontWeight: 'bold', fontFamily: 'monospace'}} />
        <RechartsTooltip 
          contentStyle={{ backgroundColor: '#0F100F', border: '1px solid #262626', borderRadius: '4px', fontSize: '10px' }}
          itemStyle={{ color: '#D4FF00', fontWeight: 'bold', textTransform: 'uppercase' }}
          labelStyle={{ color: '#525252', marginBottom: '4px', fontWeight: 'black', textTransform: 'uppercase' }}
        />
        <Area type="monotone" dataKey="ui" name="UI" stroke="#D4FF00" strokeWidth={2} fillOpacity={1} fill="url(#colorPrimary)" />
        <Area type="monotone" dataKey="logic" name="Logic" stroke="#FFFFFF" strokeWidth={2} fillOpacity={1} fill="url(#colorGray)" />
        <Area type="monotone" dataKey="backend" name="Backend" stroke="#A3A3A3" strokeWidth={1} strokeDasharray="5 5" fillOpacity={0} />
      </AreaChart>
    </ResponsiveContainer>
  );
}
