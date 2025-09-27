// src/App.jsx
import React from 'react';
import { motion } from 'framer-motion';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, BarChart, Bar
} from 'recharts';
import { Menu, Bell, Users, Truck, PieChart as PieIcon, BarChart as BarIcon, TrendingUp } from 'lucide-react';
import logo from './logo.jpeg';

const BRAND = {
  green: '#3A6F43',
  orange: '#F4991A',
  cream: '#F2EAD3',
  off: '#F9F5F0'
};

const monthlyData = [
  { month: 'Jan', collected: 1200, processed: 820, rewards: 150 },
  { month: 'Feb', collected: 1500, processed: 980, rewards: 210 },
  { month: 'Mar', collected: 1700, processed: 1300, rewards: 260 },
  { month: 'Apr', collected: 1650, processed: 1250, rewards: 240 },
  { month: 'May', collected: 1900, processed: 1500, rewards: 310 },
  { month: 'Jun', collected: 2200, processed: 1780, rewards: 360 },
  { month: 'Jul', collected: 2100, processed: 1700, rewards: 340 },
  { month: 'Aug', collected: 2300, processed: 1900, rewards: 380 },
  { month: 'Sep', collected: 2000, processed: 1550, rewards: 300 },
  { month: 'Oct', collected: 2400, processed: 2000, rewards: 420 },
  { month: 'Nov', collected: 2600, processed: 2300, rewards: 460 },
  { month: 'Dec', collected: 3000, processed: 2600, rewards: 520 }
];

const categoryData = [
  { name: 'Plastic', value: 400 },
  { name: 'Organic', value: 300 },
  { name: 'Metal', value: 150 },
  { name: 'Paper', value: 100 },
  { name: 'Glass', value: 50 }
];

const pieColors = [BRAND.green, BRAND.orange, '#6FBF73', '#8FB8C7', '#C4D8C2'];

const topCollectors = [
  { name: 'Collector A', kg: 420 },
  { name: 'Collector B', kg: 380 },
  { name: 'Collector C', kg: 310 },
  { name: 'Collector D', kg: 270 },
  { name: 'Collector E', kg: 200 }
];

const recentPickups = [
  { id: 'P-1001', role: 'Supplier', option: 'Resident', wt: 12, date: '2025-09-20', status: 'Completed' },
  { id: 'P-1002', role: 'Collector', option: 'E-Rickshaw', wt: 45, date: '2025-09-20', status: 'In Progress' },
  { id: 'P-1003', role: 'Supplier', option: 'Hotel', wt: 78, date: '2025-09-19', status: 'Completed' },
  { id: 'P-1004', role: 'Receiver', option: 'Compost Center', wt: 210, date: '2025-09-19', status: 'Processing' },
  { id: 'P-1005', role: 'Collector', option: 'Small Truck', wt: 520, date: '2025-09-18', status: 'Completed' }
];

function KPI({ title, value, icon }) {
  return (
    <motion.div whileHover={{ y: -6 }} className="bg-white rounded-2xl shadow p-4 flex items-center gap-4 w-full">
      <div className="p-3 rounded-lg flex-shrink-0" style={{ background: BRAND.cream }}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm text-gray-500 truncate">{title}</div>
        <div className="text-2xl font-bold truncate">{value}</div>
      </div>
    </motion.div>
  );
}

export default function Dashboard() {
  const totalCollected = monthlyData.reduce((s, r) => s + r.collected, 0);
  const totalProcessed = monthlyData.reduce((s, r) => s + r.processed, 0);
  const activeCollectors = 124; 
  const rewardsDistributed = monthlyData.reduce((s, r) => s + r.rewards, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9F5F0] to-[#F2EAD3]">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 grid grid-cols-12 gap-4 sm:gap-6">

        {/* Sidebar */}
        <aside className="col-span-12 md:col-span-3 lg:col-span-2 bg-[#3A6F43] text-white rounded-2xl p-4 sm:p-6 h-auto md:h-[90vh]">
          <div className="flex items-center gap-3 mb-6">
            <img src={logo} alt="ECHO MITRA" className="w-12 h-12 rounded-full border-2 border-white flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="font-bold text-lg truncate">ECHO MITRA</div>
              <div className="text-xs opacity-80 truncate">Waste & Rewards</div>
            </div>
          </div>

          <nav className="space-y-3 mt-6">
            <a className="flex items-center gap-3 p-3 rounded-lg bg-white/10 hover:bg-white/20 transition text-white"><Menu size={18} /> Dashboard</a>
            <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition text-white"><Users size={18} /> Suppliers</a>
            <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition text-white"><Truck size={18} /> Collectors</a>
            <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition text-white"><PieIcon size={18} /> Receivers</a>
            <a className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/10 transition text-white"><BarIcon size={18} /> Reports</a>
          </nav>

          <div className="mt-8 text-xs text-white/70">Quick Links</div>
          <div className="mt-2 flex flex-col gap-2">
            <button className="text-sm p-2 rounded-lg bg-white/10 w-full">Export CSV</button>
            <button className="text-sm p-2 rounded-lg bg-white/10 w-full">Settings</button>
          </div>
        </aside>

        {/* Main content */}
        <main className="col-span-12 md:col-span-9 lg:col-span-10 flex flex-col gap-6">

          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-[#3A6F43]">ECHO MITRA Dashboard</h1>
              <p className="text-sm text-gray-600">Overview of collection, processing and rewards</p>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4 w-full sm:w-auto">
              <input placeholder="Search" className="w-full sm:w-auto px-4 py-2 rounded-xl border focus:outline-none" />
              <button className="p-2 rounded-lg bg-white shadow flex-shrink-0"><Bell size={18} /></button>
              <div className="flex items-center gap-2 bg-white rounded-full p-2 shadow flex-shrink-0">
                <img src={logo} alt="avatar" className="w-8 h-8 rounded-full" />
                <div className="text-sm truncate">Admin</div>
              </div>
            </div>
          </div>

          {/* KPI row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPI title="Total Collected (kg)" value={`${totalCollected.toLocaleString()}`} icon={<TrendingUp color={BRAND.green} />} />
            <KPI title="Total Processed (kg)" value={`${totalProcessed.toLocaleString()}`} icon={<PieIcon color={BRAND.orange} />} />
            <KPI title="Active Collectors" value={activeCollectors} icon={<Users color={BRAND.green} />} />
            <KPI title="Rewards Distributed" value={`${rewardsDistributed.toLocaleString()} pts`} icon={<BarIcon color={BRAND.orange} />} />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow p-4 flex flex-col">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-700 truncate">Monthly Trend</h3>
                <div className="text-sm text-gray-500">kg & rewards</div>
              </div>
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="collected" stroke={BRAND.green} strokeWidth={2} />
                    <Line type="monotone" dataKey="processed" stroke={BRAND.orange} strokeWidth={2} />
                    <Line type="monotone" dataKey="rewards" stroke="#6B7280" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-4 flex flex-col">
              <h3 className="font-semibold text-gray-700 mb-2 truncate">Waste Composition</h3>
              <div className="w-full h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} fill="#8884d8" label>
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 flex flex-col gap-2">
                {categoryData.map((c, i) => (
                  <div key={c.name} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: pieColors[i] }}></span>
                    <span className="flex-1 text-gray-600 truncate">{c.name}</span>
                    <span className="font-semibold">{c.value} kg</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bar chart + Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl shadow p-4 flex flex-col">
              <h3 className="font-semibold text-gray-700 mb-2 truncate">Top Collectors (kg)</h3>
              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topCollectors} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis dataKey="name" type="category" />
                    <Tooltip />
                    <Bar dataKey="kg" fill={BRAND.green} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow p-4">
              <h3 className="font-semibold text-gray-700 mb-2 truncate">Recent Pickups</h3>
              <table className="w-full text-sm table-auto">
                <thead>
                  <tr className="text-left text-gray-500">
                    <th className="p-2">ID</th>
                    <th className="p-2">Role</th>
                    <th className="p-2">Option</th>
                    <th className="p-2">Weight (kg)</th>
                    <th className="p-2">Date</th>
                    <th className="p-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPickups.map(r => (
                    <tr key={r.id} className="border-t">
                      <td className="p-2 truncate">{r.id}</td>
                      <td className="p-2 truncate">{r.role}</td>
                      <td className="p-2 truncate">{r.option}</td>
                      <td className="p-2 truncate">{r.wt}</td>
                      <td className="p-2 truncate">{r.date}</td>
                      <td className="p-2">
                        <span className={`px-3 py-1 rounded-full text-xs ${r.status === 'Completed' ? 'bg-green-100 text-green-800' : r.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>
                          {r.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
