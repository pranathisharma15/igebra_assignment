// components/SkillBar.jsx
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// load Recharts components dynamically to avoid SSR issues
const BarChart = dynamic(() => import('recharts').then(m => m.BarChart), { ssr: false });
const Bar = dynamic(() => import('recharts').then(m => m.Bar), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });

export default function SkillBar({ data = [] }) {
  const [mounted, setMounted] = useState(false);
  useEffect(()=> setMounted(true), []);

  if (!data.length || !mounted) return <div style={{height:300}}>Loading chart...</div>;

  const skills = ["comprehension","attention","focus","retention"];
  const dataset = skills.map(s => {
    const meanSkill = data.reduce((a,b)=>a+b[s], 0)/data.length;
    return { skill: s, value: Number(meanSkill.toFixed(1)) };
  });

  return (
    <div style={{ width: "100%", height: 320 }}>
      <h3 className="text-lg mb-2">Average Skill Scores</h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={dataset}>
          <XAxis dataKey="skill" stroke="#cbd5e1" />
          <YAxis stroke="#cbd5e1" />
          <Tooltip />
          <Bar dataKey="value" name="Avg Skill" barSize={30}/>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
