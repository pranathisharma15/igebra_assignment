import { useEffect, useState } from "react";
import Layout from "./Layout.jsx";
import StudentTable from "./StudentsTable.jsx";
import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ScatterChart, Scatter,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from "recharts";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [selectedStudent, setSelectedStudent] = useState(null);

  // Load data from Firestore
  useEffect(() => {
    const fetchStudents = async () => {
      const querySnapshot = await getDocs(collection(db, "students"));
      const studentsData = querySnapshot.docs.map(doc => {
        const data = doc.data();
        // Assign Top_Skill based on cluster
        let Top_Skill = "Unknown";
        if (data.cluster === 0) Top_Skill = "Comprehension";
        else if (data.cluster === 1) Top_Skill = "Attention";
        else if (data.cluster === 2) Top_Skill = "Focus";
        else if (data.cluster === 3) Top_Skill = "Retention";
        return { ...data, Top_Skill };
      });
      setStudents(studentsData);
      setSelectedStudent(studentsData[0] || null);
    };
    fetchStudents();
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
          <>
            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">Avg Assessment</h3>
                <p className="text-2xl font-bold text-gray-900">
                  {students.length > 0 ? (students.reduce((sum, s) => sum + s.assessment_score, 0) / students.length).toFixed(1) : 0}%
                </p>
              </div>
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">Top Skill</h3>
                <p className="text-2xl font-bold text-gray-900">
                  {skillData.length > 0 ? skillData.reduce((prev, current) => (prev.value > current.value) ? prev : current).category : "N/A"}
                </p>
              </div>
              <div className="bg-white rounded-xl shadow p-6">
                <h3 className="text-gray-500">Engagement</h3>
                <p className="text-2xl font-bold text-gray-900">
                  {students.length > 0 ? (students.reduce((sum, s) => sum + s.engagement_time, 0) / students.length).toFixed(1) : 0} min
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mb-6">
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

            {/* Radar chart for selected student */}
            {selectedStudent && (
              <div>
                <h2 className="text-lg font-semibold text-white mb-2">Student Profile: {selectedStudent.name}</h2>
                <RadarChart outerRadius={90} width={500} height={400} data={[
                  { skill: "Comprehension", value: selectedStudent.comprehension },
                  { skill: "Attention", value: selectedStudent.attention },
                  { skill: "Focus", value: selectedStudent.focus },
                  { skill: "Retention", value: selectedStudent.retention },
                  { skill: "Engagement", value: selectedStudent.engagement_time }
                ]}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="skill" stroke="#fff"/>
                  <PolarRadiusAxis />
                  <Radar dataKey="value" stroke="#8884d8" fill="#8884d8" fillOpacity={0.6} />
                </RadarChart>
              </div>
            )}
            </div>

            <div>
              <h2 className="text-lg font-semibold text-white mb-2">Student Table</h2>
              <StudentTable students={students} onStudentClick={setSelectedStudent} />
            </div>
          </>
        )}

        {/* Students Tab */}
        {activeTab === "students" && (
          <div>
            <StudentTable students={students} onStudentClick={setSelectedStudent} />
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
