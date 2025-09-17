// components/OverviewCards.jsx
import React from "react";

export default function OverviewCards({ data = [] }) {
  if (!data.length) {
    return <div className="grid grid-cols-4 gap-4 mt-4">
      {Array.from({length:4}).map((_,i)=> <div key={i} className="h-24 card rounded-2xl" />)}
    </div>;
  }

  const avg = arr => (arr.reduce((a,b)=>a+b,0)/arr.length) || 0;
  const avgScore = avg(data.map(d=>d.assessment_score)).toFixed(1);
  const avgEng = avg(data.map(d=>d.engagement_time)).toFixed(1);

  // find top avg skill
  const skillNames = ["comprehension","attention","focus","retention"];
  const top = skillNames.map(s => ({ s, mean: avg(data.map(d=>d[s]))}))
                .sort((a,b) => b.mean - a.mean)[0];

  const cards = [
    { title: "Avg Assessment", value: avgScore },
    { title: "Top Avg Skill", value: `${top.s} (${top.mean.toFixed(1)})` },
    { title: "Avg Engagement (min)", value: avgEng },
    { title: "# Students", value: data.length }
  ];

  return (
    <div className="grid grid-cols-4 gap-4 mt-4">
      {cards.map(c => (
        <div key={c.title} className="p-4 rounded-2xl card">
          <div className="text-sm text-slate-300">{c.title}</div>
          <div className="text-2xl font-semibold">{c.value}</div>
        </div>
      ))}
    </div>
  );
}
