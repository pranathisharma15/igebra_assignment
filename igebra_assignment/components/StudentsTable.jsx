import { useState } from "react";

const students = [
  { name: "Alice", skill: "Python", score: 90 },
  { name: "Bob", skill: "SQL", score: 75 },
  { name: "Charlie", skill: "React", score: 88 },
];

export default function StudentTable() {
  const [query, setQuery] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Student Profiles</h3>
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">Name</th>
            <th className="p-2">Top Skill</th>
            <th className="p-2">Score</th>
          </tr>
        </thead>
        <tbody>
          {filtered.map((s, i) => (
            <tr key={i} className="border-b hover:bg-gray-50">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.skill}</td>
              <td className="p-2">{s.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
