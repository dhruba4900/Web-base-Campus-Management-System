import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Admin() {
  return (
    <>
      <Navbar />
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 p-10 space-y-10"
        >
          <h1 className="text-2xl font-semibold">
            Admin Control Center
          </h1>

          {/* Sections */}
          <AdminUsers />
          <AdminRules />
          <AdminSystem />
        </motion.main>
      </div>
    </>
  );
}

function AdminUsers() {
  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-4">
        User Management
      </h2>

      <div className="grid grid-cols-3 gap-4">
        <button className="admin-btn">➕ Add Student</button>
        <button className="admin-btn">➕ Add Teacher</button>
        <button className="admin-btn">🔐 Assign Roles</button>
      </div>
    </div>
  );
}

function AdminRules() {
  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-6">
        Academic Rules Engine
      </h2>

      <div className="grid grid-cols-2 gap-6">
        {/* Attendance Rule */}
        <div>
          <label className="font-medium">
            Minimum Attendance %
          </label>
          <input
            type="number"
            defaultValue={75}
            className="w-full mt-2 p-2 border rounded"
          />
        </div>

        {/* Late Entry Rule */}
        <div>
          <label className="font-medium">
            Late Entry Allowed (minutes)
          </label>
          <input
            type="number"
            defaultValue={10}
            className="w-full mt-2 p-2 border rounded"
          />
        </div>

        {/* Auto Attendance */}
        <div className="flex items-center gap-4">
          <label className="font-medium">
            Auto Attendance
          </label>
          <input type="checkbox" />
        </div>

        {/* Exam Eligibility */}
        <div className="flex items-center gap-4">
          <label className="font-medium">
            Block Exam Below Attendance
          </label>
          <input type="checkbox" />
        </div>
      </div>
    </div>
  );
}

function AdminSystem() {
  return (
    <div className="soft-card p-6">
      <h2 className="text-lg font-semibold mb-6">
        System Controls
      </h2>

      <div className="grid grid-cols-3 gap-4">
        <Toggle label="Enable Attendance Module" />
        <Toggle label="Lock Semester" />
        <Toggle label="Emergency Override" />
      </div>
    </div>
  );
}

function Toggle({ label }) {
  return (
    <div className="flex justify-between items-center border p-3 rounded">
      <span>{label}</span>
      <input type="checkbox" />
    </div>
  );
}

