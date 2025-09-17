// pages/index.js
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

import Layout from "../components/Layout";
import OverviewCards from "../components/OverviewCards";
import SkillBar from "../components/SkillBar";
import AttentionScatter from "../components/AttentionScatter";
import RadarProfile from "../components/RadarProfile";
import StudentsTable from "../components/StudentsTable";
import InsightsPanel from "../components/InsightsPanel";

export default function Home() {
  const [data, setData] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStudents(){
      try {
        const snap = await getDocs(collection(db, "students"));
        const arr = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        setData(arr);
        if (arr.length) setSelected(arr[0]);
      } catch (err) {
        console.error("Error fetching students:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStudents();
  }, []);

  return (
    <Layout>
      <div className="space-y-6">
        <OverviewCards data={data} />
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7 card rounded-2xl p-4">
            <SkillBar data={data} />
          </div>
          <div className="col-span-5 space-y-6">
            <div className="card rounded-2xl p-4">
              <AttentionScatter data={data} onSelect={setSelected} />
            </div>
            <div className="card rounded-2xl p-4">
              <RadarProfile student={selected} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-9 card rounded-2xl p-4">
            <StudentsTable data={data} onSelect={setSelected} />
          </div>
          <div className="col-span-3 card rounded-2xl p-4">
            <InsightsPanel data={data} />
          </div>
        </div>
      </div>
    </Layout>
  );
}
