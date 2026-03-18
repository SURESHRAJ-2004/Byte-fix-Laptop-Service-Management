import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiToggleLeft, FiToggleRight, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import api from '../api/axios';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(null);

  const fetchUsers = useCallback(() => {
    setLoading(true);
    api.get('/admin/users', { params: { page, limit: 10 } })
      .then(({ data }) => { setUsers(data.users); setTotal(data.total); })
      .catch(() => toast.error('Failed to load users'))
      .finally(() => setLoading(false));
  }, [page]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const toggleStatus = async (id) => {
    setToggling(id);
    try {
      const { data } = await api.put(`/admin/users/${id}/toggle`);
      setUsers((prev) => prev.map((u) => u._id === id ? { ...u, isActive: data.user.isActive } : u));
      toast.success(data.message);
    } catch { toast.error('Failed to update user'); }
    finally { setToggling(null); }
  };

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Users</h1>
        <span className="text-gray-400 text-sm">{total} users</span>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-500">
              {['#', 'Name', 'Email', 'Phone', 'Joined', 'Status', 'Action'].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr><td colSpan={7} className="py-12 text-center">
                <div className="animate-spin border-4 border-primary-500 border-t-transparent rounded-full w-8 h-8 mx-auto" />
              </td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan={7} className="py-12 text-center text-gray-400">No users found</td></tr>
            ) : users.map((user, i) => (
              <motion.tr key={user._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                className="hover:bg-white/3 transition-colors">
                <td className="py-3 px-4 text-gray-500 text-xs">{(page - 1) * 10 + i + 1}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-primary-700/60 flex items-center justify-center text-xs font-bold text-primary-300">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>
                    <span className="text-gray-200 font-medium">{user.name}</span>
                  </div>
                </td>
                <td className="py-3 px-4 text-gray-400">{user.email}</td>
                <td className="py-3 px-4 text-gray-400">{user.phone || '—'}</td>
                <td className="py-3 px-4 text-gray-500 text-xs">{new Date(user.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="py-3 px-4">
                  <span className={`badge ${user.isActive ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="py-3 px-4">
                  <button onClick={() => toggleStatus(user._id)} disabled={toggling === user._id}
                    className={`flex items-center gap-1.5 text-xs font-medium transition-colors
                      ${user.isActive ? 'text-red-400 hover:text-red-300' : 'text-green-400 hover:text-green-300'}
                      ${toggling === user._id ? 'opacity-50 cursor-wait' : ''}`}>
                    {toggling === user._id
                      ? <span className="animate-spin border-2 border-current border-t-transparent rounded-full w-3 h-3" />
                      : user.isActive ? <FiToggleRight size={16} /> : <FiToggleLeft size={16} />}
                    {user.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:border-primary-500 disabled:opacity-40 transition-all">
              <FiChevronLeft />
            </button>
            <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:border-primary-500 disabled:opacity-40 transition-all">
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
