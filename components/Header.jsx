// components/Header.jsx
export default function Header(){
	return (
	  <header className="flex items-center justify-between">
		<div className="flex items-center gap-4">
		  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-teal-400 flex items-center justify-center font-bold text-black">IG</div>
		  <div>
			<h1 className="text-2xl font-semibold text-gray-900">igebra — Cognitive Dashboard</h1>
			<div className="text-sm text-gray-700">Student cognitive skills & performance</div>
		  </div>
		</div>
		<div className="flex items-center gap-3">
		  <input placeholder="Quick search..." className="px-3 py-2 rounded-lg bg-white/6 text-gray-900" />
		  <div className="w-9 h-9 rounded-full bg-white/6" />
		</div>
	  </header>
	);
  }
  