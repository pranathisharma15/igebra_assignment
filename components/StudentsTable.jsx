import { useState } from "react";

export default function StudentTable({ students, onStudentClick }) {
  const [query, setQuery] = useState("");

  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="bg-white rounded-xl shadow p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Student Profiles</h3>
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded text-gray-900"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="max-h-96 overflow-y-auto">
        <table className="min-w-full text-left border-collapse text-gray-900">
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
              <td className="p-2">
                <button
                  className="text-left w-full hover:bg-blue-200 px-2 py-1 rounded transition-colors"
                  onClick={() => onStudentClick(s)}
                >
                  {s.name}
                </button>
              </td>
              <td className="p-2">{s.Top_Skill || s.skill}</td>
              <td className="p-2">{s.assessment_score || s.score}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </div>
  );
}
