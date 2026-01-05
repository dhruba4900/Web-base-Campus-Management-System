import { useEffect, useState } from "react";

const API = "http://localhost:5000/api/users";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load users from backend
  async function loadUsers() {
    const res = await fetch(API);
    const data = await res.json();
    setUsers(data);
  }

  // Add Student (REAL DB)
  async function handleAddStudent() {
    setLoading(true);
    await fetch(`${API}/student`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New Student" }),
    });
    await loadUsers();
    setLoading(false);
  }

  // Add Teacher (REAL DB)
  async function handleAddTeacher() {
    setLoading(true);
    await fetch(`${API}/teacher`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "New Teacher" }),
    });
    await loadUsers();
    setLoading(false);
  }

  // Load users on page open
  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-4">
        User Management (REAL DATABASE)
      </h2>

      <div className="flex gap-4 mb-6">
        <button
          className="admin-btn"
          onClick={handleAddStudent}
          disabled={loading}
        >
          ➕ Add Student
        </button>

        <button
          className="admin-btn"
          onClick={handleAddTeacher}
          disabled={loading}
        >
          ➕ Add Teacher
        </button>
      </div>

      <table className="w-full text-sm border">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Type</th>
            <th className="border p-2">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u._id}>
              <td className="border p-2">{u.name}</td>
              <td className="border p-2">{u.type}</td>
              <td className="border p-2">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
