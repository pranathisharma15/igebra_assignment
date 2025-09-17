// components/RadarProfile.jsx
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const RadarChart = dynamic(() => import('recharts').then(m => m.RadarChart), { ssr: false });
const PolarGrid = dynamic(() => import('recharts').then(m => m.PolarGrid), { ssr: false });
const PolarAngleAxis = dynamic(() => import('recharts').then(m => m.PolarAngleAxis), { ssr: false });
const PolarRadiusAxis = dynamic(() => import('recharts').then(m => m.PolarRadiusAxis), { ssr: false });
const Radar = dynamic(() => import('recharts').then(m => m.Radar), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });

export default function RadarProfile({ student }) {
  const [mounted, setMounted] = useState(false);
  useEffect(()=> setMounted(true), []);

  if (!student) return <div>Select a student to see profile</div>;
  if (!mounted) return <div style={{height:260}}>Loading radar...</div>;

  const data = [
    { metric: "Comprehension", value: student.comprehension },
    { metric: "Attention", value: student.attention },
    { metric: "Focus", value: student.focus },
    { metric: "Retention", value: student.retention },
    { metric: "Engagement", value: Math.min(student.engagement_time, 100) } // scaled
  ];

  return (
    <div style={{ height: 260 }}>
      <h3 className="text-lg mb-2">Student Profile — {student.name}</h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid />
          <PolarAngleAxis dataKey="metric" />
          <PolarRadiusAxis angle={30} domain={[0,100]} />
          <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
