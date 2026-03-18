import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { FiUsers, FiTool, FiClock, FiCheckCircle, FiAlertCircle, FiXCircle } from 'react-icons/fi';
import api from '../api/axios';

const COLORS = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const StatCard = ({ label, value, icon, color, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="card">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-gray-400 text-sm">{label}</p>
        <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
      </div>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${color.replace('text-', 'bg-').replace('400', '900/60')}`}>
        {icon}
      </div>
    </div>
  </motion.div>
);

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/stats').then(({ data }) => setData(data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="animate-spin border-4 border-primary-500 border-t-transparent rounded-full w-10 h-10" /></div>;

  const { stats, monthly, byIssueType, recentRequests } = data;

  const monthlyData = monthly.map((m) => ({
    name: MONTHS[m._id.month - 1],
    requests: m.count,
  }));

  const STATUS_CONFIG = {
    Pending: { color: 'bg-yellow-500/20 text-yellow-400' },
    'In Progress': { color: 'bg-blue-500/20 text-blue-400' },
    Completed: { color: 'bg-green-500/20 text-green-400' },
    Cancelled: { color: 'bg-red-500/20 text-red-400' },
    Diagnosed: { color: 'bg-purple-500/20 text-purple-400' },
    Repaired: { color: 'bg-cyan-500/20 text-cyan-400' },
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Requests" value={stats.totalRequests} icon={<FiTool />} color="text-primary-400" delay={0} />
        <StatCard label="Pending" value={stats.pending} icon={<FiClock />} color="text-yellow-400" delay={0.05} />
        <StatCard label="In Progress" value={stats.inProgress} icon={<FiAlertCircle />} color="text-blue-400" delay={0.1} />
        <StatCard label="Completed" value={stats.completed} icon={<FiCheckCircle />} color="text-green-400" delay={0.15} />
        <StatCard label="Cancelled" value={stats.cancelled} icon={<FiXCircle />} color="text-red-400" delay={0.2} />
        <StatCard label="Total Users" value={stats.totalUsers} icon={<FiUsers />} color="text-purple-400" delay={0.25} />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Requests */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">Monthly Requests</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyData}>
              <XAxis dataKey="name" stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <YAxis stroke="#6b7280" tick={{ fill: '#9ca3af', fontSize: 12 }} />
              <Tooltip contentStyle={{ background: '#1e2433', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="requests" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* By Issue Type */}
        <div className="card">
          <h2 className="text-lg font-semibold text-white mb-4">By Issue Type</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={byIssueType} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={80} label={({ _id, percent }) => `${_id} ${(percent * 100).toFixed(0)}%`}>
                {byIssueType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: '#1e2433', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 8, color: '#fff' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Requests */}
      <div className="card">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Requests</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 border-b border-white/10">
                {['Ticket', 'Customer', 'Issue', 'Status', 'Date'].map((h) => (
                  <th key={h} className="text-left py-2 px-3 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {recentRequests.map((r) => {
                const sc = STATUS_CONFIG[r.status] || { color: 'bg-gray-500/20 text-gray-400' };
                return (
                  <tr key={r._id} className="hover:bg-white/3 transition-colors">
                    <td className="py-3 px-3 font-mono text-primary-400">{r.ticketId}</td>
                    <td className="py-3 px-3 text-gray-300">{r.user?.name}</td>
                    <td className="py-3 px-3 text-gray-400">{r.issueType}</td>
                    <td className="py-3 px-3"><span className={`badge ${sc.color}`}>{r.status}</span></td>
                    <td className="py-3 px-3 text-gray-500">{new Date(r.createdAt).toLocaleDateString('en-IN')}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
