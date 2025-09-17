import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	Tooltip,
	ResponsiveContainer,
	LineChart,
	Line,
  } from "recharts";
  
  const skillData = [
	{ skill: "Python", score: 82 },
	{ skill: "SQL", score: 75 },
	{ skill: "React", score: 88 },
  ];
  
  const attentionData = [
	{ week: 1, attention: 70, assessment: 65 },
	{ week: 2, attention: 80, assessment: 75 },
	{ week: 3, attention: 78, assessment: 74 },
  ];
  
  export default function Charts() {
	return (
	  <div className="grid md:grid-cols-2 gap-6">
		{/* Bar chart */}
		<div className="bg-white rounded-xl shadow p-6">
		  <h3 className="text-lg font-semibold mb-4 text-gray-900">Average Skill Scores</h3>
		  <ResponsiveContainer width="100%" height={250}>
			<BarChart data={skillData}>
			  <XAxis dataKey="skill" />
			  <YAxis />
			  <Tooltip />
			  <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
			</BarChart>
		  </ResponsiveContainer>
		</div>
  
		{/* Line chart */}
		<div className="bg-white rounded-xl shadow p-6">
		  <h3 className="text-lg font-semibold mb-4 text-gray-900">Attention vs Assessment</h3>
		  <ResponsiveContainer width="100%" height={250}>
			<LineChart data={attentionData}>
			  <XAxis dataKey="week" />
			  <YAxis />
			  <Tooltip />
			  <Line
				type="monotone"
				dataKey="attention"
				stroke="#10b981"
				strokeWidth={2}
			  />
			  <Line
				type="monotone"
				dataKey="assessment"
				stroke="#ef4444"
				strokeWidth={2}
			  />
			</LineChart>
		  </ResponsiveContainer>
		</div>
	  </div>
	);
  }
  