// components/InsightsPanel.jsx
import React from "react";

export default function InsightsPanel({ data = [] }) {
  if (!data.length) return <div>Loading insights...</div>;

  const avgScore = (data.reduce((a,b)=>a+b.assessment_score,0)/data.length).toFixed(2);

  // quick correlation (attention vs assessment)
  const corr = (xs, ys) => {
    const mx = xs.reduce((a,b)=>a+b,0)/xs.length;
    const my = ys.reduce((a,b)=>a+b,0)/ys.length;
    const num = xs.map((x,i)=> (x-mx)*(ys[i]-my)).reduce((a,b)=>a+b,0);
    const den = Math.sqrt(xs.map(x=> (x-mx)**2).reduce((a,b)=>a+b,0) * ys.map(y=> (y-my)**2).reduce((a,b)=>a+b,0));
    return (num/den).toFixed(2);
  };

  const attCorr = corr(data.map(d=>d.attention), data.map(d=>d.assessment_score));
  const personaCounts = data.reduce((acc, d)=> { acc[d.cluster] = (acc[d.cluster]||0) + 1; return acc; }, {});

  return (
    <div>
      <h3 className="text-lg mb-2">Insights</h3>
      <div className="text-sm space-y-2">
        <div>Avg assessment: <strong>{avgScore}</strong></div>
        <div>Attention vs Assessment corr.: <strong>{attCorr}</strong></div>
        <div>Persona counts:</div>
        <ul className="list-disc ml-5">
          {Object.entries(personaCounts).map(([k,v])=> <li key={k}>Cluster {k}: {v}</li>)}
        </ul>
      </div>
    </div>
  );
}
