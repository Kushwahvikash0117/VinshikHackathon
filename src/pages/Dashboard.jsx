// src/pages/Dashboard.jsx
import React from "react";
import StatCard from "../components/StatCard.jsx";

export default function Dashboard() {
  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Greeting */}
      <div>
        <h2 className="text-xl sm:text-2xl font-semibold">Welcome back, Julie 👋</h2>
        <p className="text-gray-500 text-sm sm:text-base">
          Here's what you need to focus on today
        </p>
      </div>

      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6">
        <StatCard />
      </section>
    </div>
  );
}
