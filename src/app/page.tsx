// 'use client';
// import { useState, ChangeEvent } from "react";
// import RazorpayButton from "./components/RazorpayButton";

// interface FormData {
//   amount: number;
//   name: string;
//   email: string;
//   phone: string;
// }

// export default function Home() {
//   const [formData, setFormData] = useState<FormData>({
//     amount: 100,
//     name: '',
//     email: '',
//     phone: ''
//   });
//   const userId = "user123"; // Replace with dynamic value if available

//   const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: name === 'amount' ? Number(value) : value
//     }));
//   };

//   const isFormValid = () => {
//     return formData.name && 
//            formData.email && 
//            formData.phone && 
//            formData.amount > 0;
//   };

//   return (
//     <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
//       <h1 className="text-3xl font-bold">Add Money to Wallet</h1>
      
//       <div className="w-full max-w-md space-y-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700">Name</label>
//           <input
//             type="text"
//             name="name"
//             value={formData.name}
//             onChange={handleInputChange}
//             className="mt-1 block w-full border border-gray-300 px-4 py-2 rounded-md"
//             placeholder="Enter your name"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Email</label>
//           <input
//             type="email"
//             name="email"
//             value={formData.email}
//             onChange={handleInputChange}
//             className="mt-1 block w-full border border-gray-300 px-4 py-2 rounded-md"
//             placeholder="Enter your email"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Phone</label>
//           <input
//             type="tel"
//             name="phone"
//             value={formData.phone}
//             onChange={handleInputChange}
//             className="mt-1 block w-full border border-gray-300 px-4 py-2 rounded-md"
//             placeholder="Enter your phone number"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700">Amount (₹)</label>
//           <input
//             type="number"
//             name="amount"
//             min={1}
//             value={formData.amount}
//             onChange={handleInputChange}
//             className="mt-1 block w-full border border-gray-300 px-4 py-2 rounded-md"
//             placeholder="Enter Amount"
//             required
//           />
//         </div>

//         {isFormValid() ? (
//           <RazorpayButton 
//             amount={formData.amount} 
//             userId={userId} 
//             name={formData.name}
//             email={formData.email}
//             phone={formData.phone}
//           />
//         ) : (
//           <p className="text-red-500 text-sm">Please fill in all fields correctly</p>
//         )}
//       </div>
//     </main>
//   );
// }


"use client";
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { TrendingUp, Target, Award, Calendar } from 'lucide-react';

const MonthlyPerformanceDashboard = () => {
  const data = [
    { month: 'Oct 2024', achieved: 2283, target: 20000, shortMonth: 'Oct' },
    { month: 'Nov 2024', achieved: 6514, target: 50000, shortMonth: 'Nov' },
    { month: 'Dec 2024', achieved: 70484, target: 100000, shortMonth: 'Dec' },
    { month: 'Jan 2025', achieved: 87732, target: 100000, shortMonth: 'Jan' },
    { month: 'Feb 2025', achieved: 153107, target: 100000, shortMonth: 'Feb' },
    { month: 'Mar 2025', achieved: 172326, target: 150000, shortMonth: 'Mar' },
    { month: 'Apr 2025', achieved: 35544, target: 150000, shortMonth: 'Apr' },
    { month: 'May 2025', achieved: 213470, target: 200000, shortMonth: 'May' },
    { month: 'Jun 2025', achieved: 191072, target: 200000, shortMonth: 'Jun' },
    { month: 'Jul 2025', achieved: 222793, target: 200000, shortMonth: 'Jul' },
    { month: 'Aug 2025', achieved: 156321, target: 150000, shortMonth: 'Aug' }
  ];

  const formatCurrency = (value) => {
    return `₹${value.toLocaleString('en-IN')}`;
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const achieved = payload[0].value;
      const target = payload[1].value;
      const achievementRate = ((achieved / target) * 100).toFixed(1);
      
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border border-gray-200">
          <p className="font-semibold text-gray-800 mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-green-600 flex items-center gap-1">
              <TrendingUp size={16} />
              Achieved: {formatCurrency(achieved)}
            </p>
            <p className="text-red-500 flex items-center gap-1">
              <Target size={16} />
              Target: {formatCurrency(target)}
            </p>
            <p className={`font-medium flex items-center gap-1 ${achievementRate >= 100 ? 'text-blue-600' : 'text-orange-500'}`}>
              <Award size={16} />
              Achievement: {achievementRate}%
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props) => {
    const { cx, cy, payload } = props;
    if (payload.achieved >= payload.target) {
      return (
        <circle
          cx={cx}
          cy={cy}
          r={6}
          fill="#3b82f6"
          stroke="#1d4ed8"
          strokeWidth={2}
          className="drop-shadow-sm"
        />
      );
    }
    return null;
  };

  const totalAchieved = data.reduce((sum, item) => sum + item.achieved, 0);
  const totalTarget = data.reduce((sum, item) => sum + item.target, 0);
  const overallAchievement = ((totalAchieved / totalTarget) * 100).toFixed(1);
  const monthsExceeded = data.filter(item => item.achieved >= item.target).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <Calendar className="text-blue-600" />
            Performance Dashboard
          </h1>
          <p className="text-gray-600 text-lg">Monthly Achievement vs Target Analysis</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Achieved</p>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(totalAchieved)}</p>
              </div>
              <span className="text-green-500 text-2xl">📈</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Target</p>
                <p className="text-2xl font-bold text-red-500">{formatCurrency(totalTarget)}</p>
              </div>
              <span className="text-red-500 text-2xl">🎯</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Overall Achievement</p>
                <p className={`text-2xl font-bold ${overallAchievement >= 100 ? 'text-blue-600' : 'text-orange-500'}`}>
                  {overallAchievement}%
                </p>
              </div>
              <span className={`text-2xl ${overallAchievement >= 100 ? 'text-blue-600' : 'text-orange-500'}`}>🏆</span>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Months Exceeded</p>
                <p className="text-2xl font-bold text-blue-600">{monthsExceeded}/11</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold text-sm">{monthsExceeded}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Chart */}
        <div className="bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Monthly Performance Trend</h2>
            <p className="text-gray-600">Blue dots indicate months where targets were met or exceeded</p>
          </div>
          
          <ResponsiveContainer width="100%" height={500}>
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="shortMonth" 
                stroke="#64748b"
                fontSize={12}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                tickFormatter={formatCurrency}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="line"
              />
              <Line
                type="monotone"
                dataKey="achieved"
                stroke="#10b981"
                strokeWidth={3}
                dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                name="Achieved"
                activeDot={{ r: 6, fill: '#059669' }}
              />
              <Line
                type="monotone"
                dataKey="target"
                stroke="#ef4444"
                strokeWidth={3}
                strokeDasharray="8 8"
                dot={{ fill: '#ef4444', strokeWidth: 2, r: 4 }}
                name="Target"
                activeDot={{ r: 6, fill: '#dc2626' }}
              />
              {/* Custom dots for exceeded targets */}
              <Line
                type="monotone"
                dataKey="achieved"
                stroke="transparent"
                dot={<CustomDot />}
                name=""
                legendType="none"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Monthly Breakdown */}
        <div className="mt-8 bg-white rounded-xl p-8 shadow-lg border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Monthly Breakdown</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {data.map((item, index) => {
              const achievementRate = ((item.achieved / item.target) * 100).toFixed(1);
              const isExceeded = item.achieved >= item.target;
              
              return (
                <div key={index} className={`p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                  isExceeded ? 'border-blue-200 bg-blue-50' : 'border-gray-200 bg-gray-50'
                }`}>
                  <h3 className="font-semibold text-gray-800 mb-2">{item.month}</h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-green-600">Achieved: {formatCurrency(item.achieved)}</p>
                    <p className="text-red-500">Target: {formatCurrency(item.target)}</p>
                    <p className={`font-medium ${isExceeded ? 'text-blue-600' : 'text-orange-500'}`}>
                      {achievementRate}% {isExceeded && '🎯'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonthlyPerformanceDashboard;
