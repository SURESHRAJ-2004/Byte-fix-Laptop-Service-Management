import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiSearch, FiEdit2, FiTrash2, FiX, FiSave, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import api from '../api/axios';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Diagnosed', 'Repaired', 'Completed', 'Cancelled'];
const PRIORITY_OPTIONS = ['Low', 'Medium', 'High', 'Urgent'];
const STATUS_COLOR = {
  Pending: 'bg-yellow-500/20 text-yellow-400', 'In Progress': 'bg-blue-500/20 text-blue-400',
  Diagnosed: 'bg-purple-500/20 text-purple-400', Repaired: 'bg-cyan-500/20 text-cyan-400',
  Completed: 'bg-green-500/20 text-green-400', Cancelled: 'bg-red-500/20 text-red-400',
};
const PRIORITY_COLOR = {
  Low: 'text-gray-400', Medium: 'text-blue-400', High: 'text-orange-400', Urgent: 'text-red-400',
};

export default function Services() {
  const [requests, setRequests] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  const fetchRequests = useCallback(() => {
    setLoading(true);
    const params = { page, limit: 10, ...(statusFilter && { status: statusFilter }) };
    api.get('/admin/services', { params })
      .then(({ data }) => { setRequests(data.requests); setTotal(data.total); })
      .catch(() => toast.error('Failed to load requests'))
      .finally(() => setLoading(false));
  }, [page, statusFilter]);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  const openEdit = (r) => {
    setEditingId(r._id);
    setEditForm({ status: r.status, priority: r.priority, estimatedCost: r.estimatedCost || '', estimatedDays: r.estimatedDays || '', technicianNotes: r.technicianNotes || '' });
  };

  const saveEdit = async () => {
    try {
      await api.put(`/admin/services/${editingId}`, editForm);
      toast.success('Request updated');
      setEditingId(null);
      fetchRequests();
    } catch { toast.error('Update failed'); }
  };

  const deleteRequest = async (id) => {
    if (!confirm('Delete this service request?')) return;
    try {
      await api.delete(`/admin/services/${id}`);
      toast.success('Deleted successfully');
      fetchRequests();
    } catch { toast.error('Delete failed'); }
  };

  const totalPages = Math.ceil(total / 10);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold text-white">Service Requests</h1>
        <div className="flex items-center gap-3">
          <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="input py-2 text-sm w-40 bg-dark-200">
            <option value="">All Status</option>
            {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <span className="text-gray-400 text-sm">{total} requests</span>
        </div>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-500">
              {['Ticket', 'Customer', 'Device', 'Issue', 'Status', 'Priority', 'Cost', 'Date', 'Actions'].map((h) => (
                <th key={h} className="text-left py-3 px-4 font-medium whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {loading ? (
              <tr><td colSpan={9} className="py-12 text-center text-gray-400">
                <div className="animate-spin border-4 border-primary-500 border-t-transparent rounded-full w-8 h-8 mx-auto" />
              </td></tr>
            ) : requests.length === 0 ? (
              <tr><td colSpan={9} className="py-12 text-center text-gray-400">No requests found</td></tr>
            ) : requests.map((r) => (
              <tr key={r._id} className="hover:bg-white/3 transition-colors">
                <td className="py-3 px-4 font-mono text-primary-400 text-xs">{r.ticketId}</td>
                <td className="py-3 px-4">
                  <div className="text-gray-200 text-xs font-medium">{r.user?.name}</div>
                  <div className="text-gray-500 text-xs">{r.user?.email}</div>
                </td>
                <td className="py-3 px-4 text-gray-300 text-xs whitespace-nowrap">{r.laptopBrand} {r.laptopModel}</td>
                <td className="py-3 px-4 text-gray-400 text-xs">{r.issueType}</td>
                <td className="py-3 px-4"><span className={`badge ${STATUS_COLOR[r.status]}`}>{r.status}</span></td>
                <td className={`py-3 px-4 text-xs font-medium ${PRIORITY_COLOR[r.priority]}`}>{r.priority}</td>
                <td className="py-3 px-4 text-gray-300 text-xs">{r.estimatedCost ? `₹${r.estimatedCost}` : '-'}</td>
                <td className="py-3 px-4 text-gray-500 text-xs whitespace-nowrap">{new Date(r.createdAt).toLocaleDateString('en-IN')}</td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(r)} className="text-primary-400 hover:text-primary-300 transition-colors p-1"><FiEdit2 size={14} /></button>
                    <button onClick={() => deleteRequest(r._id)} className="text-red-400 hover:text-red-300 transition-colors p-1"><FiTrash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-gray-400 text-sm">Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:border-primary-500 disabled:opacity-40 transition-all">
              <FiChevronLeft />
            </button>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:border-primary-500 disabled:opacity-40 transition-all">
              <FiChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      <AnimatePresence>
        {editingId && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-dark-100 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-lg font-semibold text-white">Update Service Request</h2>
                <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-white"><FiX /></button>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Status', field: 'status', type: 'select', opts: STATUS_OPTIONS },
                  { label: 'Priority', field: 'priority', type: 'select', opts: PRIORITY_OPTIONS },
                ].map(({ label, field, type, opts }) => (
                  <div key={field}>
                    <label className="block text-sm text-gray-400 mb-1.5">{label}</label>
                    <select value={editForm[field]} onChange={(e) => setEditForm({ ...editForm, [field]: e.target.value })}
                      className="input bg-dark-200">
                      {opts.map((o) => <option key={o} value={o} className="bg-dark-200">{o}</option>)}
                    </select>
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Est. Cost (₹)</label>
                    <input type="number" value={editForm.estimatedCost} onChange={(e) => setEditForm({ ...editForm, estimatedCost: e.target.value })}
                      placeholder="0" className="input" />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Est. Days</label>
                    <input type="number" value={editForm.estimatedDays} onChange={(e) => setEditForm({ ...editForm, estimatedDays: e.target.value })}
                      placeholder="0" className="input" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1.5">Technician Notes</label>
                  <textarea value={editForm.technicianNotes} onChange={(e) => setEditForm({ ...editForm, technicianNotes: e.target.value })}
                    rows={3} className="input resize-none" placeholder="Add notes..." />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setEditingId(null)} className="flex-1 py-2.5 rounded-xl border border-white/10 text-gray-400 hover:bg-white/5 transition-all">Cancel</button>
                <button onClick={saveEdit} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <FiSave /> Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
