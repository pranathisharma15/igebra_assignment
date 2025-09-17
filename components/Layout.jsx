// components/Layout.jsx
import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen p-6">
      <Header />
      <main className="mt-6">{children}</main>
    </div>
  );
}
