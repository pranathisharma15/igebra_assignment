export default function Layout({ children }) {
  return (
    <div className="h-screen bg-gray-100">
      {/* Main content */}
      <div className="flex flex-col">
        {/* Top nav */}
        <header className="flex items-center justify-between bg-white px-6 py-4 border-b">
          <h1 className="text-xl font-semibold text-gray-900">Student Analytics</h1>
          <div className="flex items-center gap-3">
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
