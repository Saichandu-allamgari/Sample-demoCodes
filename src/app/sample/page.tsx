"use client";
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  Scatter
} from "recharts";

const data = [
  { month: "Oct 2024", achieved: 2283, target: 20000 },
  { month: "Nov 2024", achieved: 6514, target: 50000 },
  { month: "Dec 2024", achieved: 70484, target: 100000 },
  { month: "Jan 2025", achieved: 87732, target: 100000 },
  { month: "Feb 2025", achieved: 153107, target: 100000 },
  { month: "Mar 2025", achieved: 172326, target: 150000 },
  { month: "Apr 2025", achieved: 35544, target: 150000 },
  { month: "May 2025", achieved: 213470, target: 200000 },
  { month: "Jun 2025", achieved: 191072, target: 200000 },
  { month: "Jul 2025", achieved: 222793, target: 200000 },
  { month: "Aug 2025", achieved: 156321, target: 150000 }
];

export default function AchievedVsTargetChart() {
  return (
    <ResponsiveContainer width="100%" height={400}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
        <Legend />
        
        {/* Achieved line */}
        <Line type="monotone" dataKey="achieved" stroke="green" strokeWidth={2} dot />
        
        {/* Target line */}
        <Line type="monotone" dataKey="target" stroke="red" strokeWidth={2} strokeDasharray="5 5" dot />
        
        {/* Highlight points where achieved >= target */}
        {data.map((entry, index) =>
          entry.achieved >= entry.target ? (
            <Scatter key={index} data={[entry]} fill="blue" shape="circle" r={6} />
          ) : null
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}
