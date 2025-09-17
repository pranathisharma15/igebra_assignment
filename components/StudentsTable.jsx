// components/StudentsTable.jsx
import React, { useState, useMemo } from "react";

export default function StudentsTable({ data = [], onSelect = ()=>{} }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState({ key: "assessment_score", dir: "desc" });

  const filtered = useMemo(() => {
    let res = data.filter(r => {
      const s = (r.name || "").toLowerCase();
      return s.includes(q.toLowerCase()) || (r.student_id || "").includes(q);
    });
    res = res.sort((a, b) => {
      const aV = a[sort.key] ?? 0;
      const bV = b[sort.key] ?? 0;
      return sort.dir === "asc" ? aV - bV : bV - aV;
    });
    return res;
  }, [data, q, sort]);

  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <input className="px-3 py-2 rounded-lg bg-white/5" placeholder="Search name or id..." value={q} onChange={e=>setQ(e.target.value)} />
        <div className="flex items-center gap-2">
          <select value={sort.key} onChange={e=>setSort({...sort, key:e.target.value})} className="px-2 py-1 rounded bg-white/5">
            <option value="assessment_score">Assessment</option>
            <option value="comprehension">Comprehension</option>
            <option value="attention">Attention</option>
          </select>
          <button onClick={()=>setSort({...sort, dir: sort.dir==="asc"?"desc":"asc"})} className="px-3 py-1 rounded bg-white/5">{sort.dir}</button>
        </div>
      </div>

      <div className="overflow-auto" style={{ maxHeight: 360 }}>
        <table className="w-full text-left">
          <thead className="text-slate-300">
            <tr>
              <th className="p-2">ID</th>
              <th className="p-2">Name</th>
              <th className="p-2">Class</th>
              <th className="p-2">Comp</th>
              <th className="p-2">Attn</th>
              <th className="p-2">Score</th>
              <th className="p-2">Persona</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.student_id} onClick={()=>onSelect(r)} className="cursor-pointer hover:bg-white/4">
                <td className="p-2">{r.student_id}</td>
                <td className="p-2">{r.name}</td>
                <td className="p-2">{r.class}</td>
                <td className="p-2">{r.comprehension}</td>
                <td className="p-2">{r.attention}</td>
                <td className="p-2">{r.assessment_score}</td>
                <td className="p-2">Cluster {r.cluster}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
