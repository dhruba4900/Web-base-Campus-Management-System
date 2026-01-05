export default function Navbar() {
  return (
    <header className="bg-white soft-border px-10 h-16 flex items-center">
      <h1 className="text-lg font-semibold text-blue-600">
        Smart Campus
      </h1>

      <div className="ml-auto flex items-center gap-4">
        <span className="text-sm text-gray-600">
          Admin
        </span>
        <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded">
          Logout
        </button>
      </div>
    </header>
  );
}
