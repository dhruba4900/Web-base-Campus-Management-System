import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const { pathname } = useLocation();

  const navItem = (path, label) => (
    <Link
      to={path}
      className={`block px-4 py-3 rounded ${
        pathname === path
          ? "bg-blue-100 text-blue-700"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <aside className="w-64 bg-white soft-border p-6">
      <nav className="space-y-2">
        {navItem("/dashboard", "Dashboard")}
        {navItem("/student", "Students")}
        {navItem("/teacher", "Teachers")}
        {navItem("/admin", "Admin")}
      </nav>
    </aside>
  );
}
