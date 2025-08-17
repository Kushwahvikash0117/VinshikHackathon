// src/components/StatCard.jsx
import React from "react";
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon } from "@heroicons/react/24/solid";

const Card = ({ title, value, change, positive, color }) => {
  return (
    <div className="bg-white shadow rounded-2xl p-4 flex items-center justify-between w-full">
      {/* Left */}
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <div
          className={`flex items-center text-xs font-medium mt-1 ${
            positive ? "text-green-500" : "text-red-500"
          }`}
        >
          {positive ? (
            <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
          ) : (
            <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
          )}
          {positive ? `+${change}%` : `-${change}%`}
        </div>
        <p className="text-3xl font-bold text-gray-900 mt-1">{value}</p>
      </div>

      {/* Right bars */}
      <div className="flex space-x-1 items-end">
        {[5, 11, 8, 8, 10, 7, 8].map((h, i) => (
          <div
            key={i}
            className={`w-1.5 rounded ${color}`}
            style={{ height: `${h * 2.5}px` }}
          ></div>
        ))}
      </div>
    </div>
  );
};

export default function StatCard() {
  return (
    <>
      <Card title="Active Jobs" value="43.7k" change="12.2" positive={true} color="bg-blue-500" />
      <Card title="Jobs in Progress" value="92.3k" change="31.1" positive={false} color="bg-orange-500" />
      <Card title="Finished Jobs" value="66.3k" change="3.3" positive={true} color="bg-green-500" />
      <Card title="New Leads" value="92.3k" change="31.1" positive={true} color="bg-purple-500" />
    </>
  );
}
