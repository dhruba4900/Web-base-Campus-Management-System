import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Student() {
  return (
    <>
      <Navbar />
      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />

        <motion.main
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 p-10"
        >
          <h1 className="text-2xl font-semibold mb-6">
            Student Management
          </h1>

          <div className="soft-card p-6">
            <p className="text-gray-600">
              View students, attendance, and performance.
            </p>
          </div>
        </motion.main>
      </div>
    </>
  );
}
