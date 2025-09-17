import Layout from "../components/Layout.jsx";
import StudentTable from "../components/StudentsTable.jsx";
import Charts from "../components/Charts.js";
import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import { collection, getDocs } from "firebase/firestore";

export default function Dashboard() {
  const [students, setStudents] = useState([]);
  const [avgAssessment, setAvgAssessment] = useState(0);
  const [topSkill, setTopSkill] = useState("");
  const [engagement, setEngagement] = useState(0);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    async function fetchStudents() {
      const querySnapshot = await getDocs(collection(db, "students"));
      const studentsData = [];
      let totalAssessment = 0;
      let skillCount = {};
      let totalEngagement = 0;

      querySnapshot.forEach((doc) => {
        const data = doc.data();
        studentsData.push(data);
        totalAssessment += data.assessment_score || 0;
        totalEngagement += data.engagement_time || 0;

        // Infer top skill from cluster if top_skill is missing
        let skill = data.top_skill || data.skill || "Unknown";
        if (!data.top_skill) {
          switch (data.cluster) {
            case 0:
              skill = "High Performer";
              break;
            case 1:
              skill = "Needs Reinforcement";
              break;
            case 2:
              skill = "Low Engagement";
              break;
            case 3:
            default:
              skill = "Average";
              break;
          }
        }
        skillCount[skill] = (skillCount[skill] || 0) + 1;
      });

      setStudents(studentsData);
      setAvgAssessment(
        studentsData.length ? (totalAssessment / studentsData.length).toFixed(0) : 0
      );
      setEngagement(
        studentsData.length ? (totalEngagement / studentsData.length).toFixed(0) : 0
      );

      // Find top skill
      let maxCount = 0;
      let maxSkill = "";
      for (const skill in skillCount) {
        if (skillCount[skill] > maxCount) {
          maxCount = skillCount[skill];
          maxSkill = skill;
        }
      }
      setTopSkill(maxSkill);
    }

    fetchStudents();
  }, []);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <button
            className={`bg-white rounded-xl shadow p-6 font-semibold ${
              activeTab === "overview" ? "text-gray-900" : "text-gray-400"
            }`}
            onClick={() => setActiveTab("overview")}
          >
            Overview
          </button>
          <button
            className={`bg-white rounded-xl shadow p-6 font-semibold ${
              activeTab === "students" ? "text-gray-900" : "text-gray-400"
            }`}
            onClick={() => setActiveTab("students")}
          >
            Students
          </button>
          <button
            className={`bg-white rounded-xl shadow p-6 font-semibold ${
              activeTab === "analytics" ? "text-gray-900" : "text-gray-400"
            }`}
            onClick={() => setActiveTab("analytics")}
          >
            Analytics
          </button>
        </div>

        {activeTab === "overview" && (
          <div>
            <div className="mt-6">
              <Charts />
            </div>
            <div className="mt-6">
              <StudentTable students={students} />
            </div>
          </div>
        )}

        {activeTab === "students" && (
          <div className="mt-6">
            <StudentTable students={students} />
          </div>
        )}

        {activeTab === "analytics" && (
          <div className="mt-6">
            <Charts />
          </div>
        )}
      </div>
    </Layout>
  );
}
