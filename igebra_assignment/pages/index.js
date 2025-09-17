import Layout from "../components/Layout.jsx";
import StudentTable from "../components/StudentsTable.jsx";
import Charts from "../components/Charts.js";



export default function Dashboard() {
  return (
    <Layout>
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Avg Assessment</h3>
          <p className="text-2xl font-bold">82%</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Top Skill</h3>
          <p className="text-2xl font-bold">Problem Solving</p>
        </div>
        <div className="bg-white rounded-xl shadow p-6">
          <h3 className="text-gray-500">Engagement</h3>
          <p className="text-2xl font-bold">76%</p>
        </div>
      </div>

      {/* Charts */}
      <Charts />

      {/* Table */}
      <div className="mt-6">
        <StudentTable />
      </div>
    </Layout>
  );
}
