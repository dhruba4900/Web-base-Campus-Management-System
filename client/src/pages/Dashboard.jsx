import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

export default function Dashboard() {
  const cards = [
    { title: "Students", value: "1,240" },
    { title: "Teachers", value: "86" },
    { title: "Attendance", value: "92%" },
  ];

  return (
    <>
      <Navbar />

      <div className="flex bg-gray-100 min-h-screen">
        <Sidebar />

        <main className="flex-1 p-10">
          <h1 className="text-2xl font-semibold mb-6">
            Dashboard Overview
          </h1>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03 }}
                className="soft-card p-6"
              >
                <p className="text-sm text-gray-500">
                  {card.title}
                </p>
                <p className="text-3xl font-bold mt-2">
                  {card.value}
                </p>
              </motion.div>
            ))}
          </div>
        </main>
      </div>
    </>
  );
}
