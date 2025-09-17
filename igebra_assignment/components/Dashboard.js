import { useEffect, useState } from "react";
import Layout from "./Layout.jsx";
import StudentTable from "./StudentsTable.jsx";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ScatterChart, Scatter,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  // Load CSV data
  useEffect(() => {
    fetch("/students_with_clusters.csv")
      .then(res => res.text())
      .then(data => {
        const rows = data.split("\n").slice(1);
        const parsed = rows.map(row => {
          const [
            student_id, name, cls,
            comprehension, attention, focus, retention,
            engagement_time, assessment_score, cluster, topSkill
          ] = row.split(",");

          return {
            student_id,
            name,
            class: cls,
            comprehension: +comprehension,
            attention: +attention,
            focus: +focus,
            retention: +retention,
            engagement_time: +engagement_time,
            assessment_score: +assessment_score,
            cluster: +cluster,
            Top_Skill: topSkill || "Unknown"
          };
        }).filter(s => s.name);

        setStudents(parsed);
      });
  }, []);

  // Bar chart data: Avg assessment_score by Top Skill
  const skillData = Object.values(
    students.reduce((acc, s) => {
      if (!acc[s.Top_Skill]) acc[s.Top_Skill] = { category: s.Top_Skill, value: 0, count: 0 };
      acc[s.Top_Skill].value += s.assessment_score;
      acc[s.Top_Skill].count += 1;
      return acc;
    }, {})
  ).map(d => ({ category: d.category, value: (d.value/d.count).toFixed(2) }));

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 space-y-6">
        <h1 className="text-2xl font-bold text-white">Cognitive Skills & Student Performance Dashboard</h1>

        {/* Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {["overview", "students", "analytics"].map(tab => (
            <button
              key={tab}
              className={`bg-white rounded-xl shadow p-6 font-semibold ${
                activeTab === tab ? "text-gray-900" : "text-gray-400"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Top Skill vs Avg Assessment Score</h2>
              <BarChart width={500} height={300} data={skillData}>
                <XAxis dataKey="category" stroke="#fff"/>
                <YAxis stroke="#fff"/>
                <Tooltip />
                <Bar dataKey="value" fill="#8884d8" />
              </BarChart>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Attention vs Assessment Score</h2>
              <ScatterChart width={500} height={300}>
                <XAxis dataKey="attention" stroke="#fff"/>
                <YAxis dataKey="assessment_score" stroke="#fff"/>
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={students} fill="#82ca9d" />
              </ScatterChart>
            </div>

            {/* Radar chart for first student */}
            {students[0] && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-2">Student Profile: {students[0].name}</h2>
                <RadarChart outerRadius={90} width={500} height={400} data={[
                  { skill: "Comprehension", value: students[0].comprehension },
                  { skill: "Attention", value: students[0].attention },
                  { skill: "Focus", value: students[0].focus },
                  { skill: "Retention", value: students[0].retention },
                  { skill: "Engagement", value: students[0].engagement_time }
                ]}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" stroke="#fff"/>
                  <PolarRadiusAxis />
                  <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                </RadarChart>
              </div>
            )}

            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Student Table</h2>
              <StudentTable students={students} />
            </div>
          </div>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div>
            <StudentTable students={students} />
          </div>
        )}

        {/* Analytics Tab */}
        {activeTab === "analytics" && (
          <div className="space-y-6">
            <h2 className="text-lg font-semibold text-white mb-2">Top Skill vs Avg Assessment Score</h2>
            <BarChart width={500} height={300} data={skillData}>
              <XAxis dataKey="category" stroke="#fff"/>
              <YAxis stroke="#fff"/>
              <Tooltip />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>

            <h2 className="text-lg font-semibold text-white mb-2">Attention vs Assessment Score</h2>
            <ScatterChart width={500} height={300}>
              <XAxis dataKey="attention" stroke="#fff"/>
              <YAxis dataKey="assessment_score" stroke="#fff"/>
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={students} fill="#82ca9d" />
            </ScatterChart>
          </div>
        )}
      </div>
    </Layout>
  );
}
