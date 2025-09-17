export default function Layout({ children }) {
  return (
    <div className="h-screen bg-gray-100">
      {/* Main content */}
      <div className="flex flex-col">
        {/* Top nav */}
        <header className="flex items-center bg-white px-6 py-4 border-b relative">
          <h1 className="text-2xl font-bold text-gray-900 absolute left-1/2 transform -translate-x-1/2">Student Analytics</h1>
          <div className="flex items-center gap-3 ml-auto">
            <span className="text-gray-900">Admin</span>
            <img
              src="https://ui-avatars.com/api/?name=Admin"
              alt="avatar"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
