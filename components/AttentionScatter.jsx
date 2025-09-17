// components/AttentionScatter.jsx
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";

const ScatterChart = dynamic(() => import('recharts').then(m => m.ScatterChart), { ssr: false });
const Scatter = dynamic(() => import('recharts').then(m => m.Scatter), { ssr: false });
const XAxis = dynamic(() => import('recharts').then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import('recharts').then(m => m.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import('recharts').then(m => m.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import('recharts').then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import('recharts').then(m => m.ResponsiveContainer), { ssr: false });

export default function AttentionScatter({ data = [], onSelect = ()=>{} }) {
  const [mounted, setMounted] = useState(false);
  useEffect(()=> setMounted(true), []);

  if (!data.length || !mounted) return <div style={{height:300}}>Loading scatter...</div>;

  const d = data.map(s => ({ x: s.attention, y: s.assessment_score, name: s.name, id: s.student_id }));
  return (
    <div style={{ width: "100%", height: 260 }}>
      <h3 className="text-lg mb-2">Attention vs Assessment</h3>
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid />
          <XAxis dataKey="x" name="Attention" />
          <YAxis dataKey="y" name="Assessment" />
          <Tooltip cursor={{ strokeDasharray: '3 3' }} />
          <Scatter name="students" data={d} onClick={(entry)=> {
            if (entry && entry.id) {
              const s = data.find(st => st.student_id === entry.id);
              onSelect(s);
            }
          }} />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
