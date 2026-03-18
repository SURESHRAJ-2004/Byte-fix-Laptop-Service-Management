import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiPlus, FiEye, FiClock, FiCheckCircle, FiAlertCircle, FiXCircle, FiLoader } from 'react-icons/fi';
import api from '../api/axios';

const STATUS_CONFIG = {
  Pending: { color: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', icon: <FiClock /> },
  'In Progress': { color: 'bg-blue-500/20 text-blue-400 border-blue-500/30', icon: <FiLoader /> },
  Diagnosed: { color: 'bg-purple-500/20 text-purple-400 border-purple-500/30', icon: <FiAlertCircle /> },
  Repaired: { color: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30', icon: <FiCheckCircle /> },
  Completed: { color: 'bg-green-500/20 text-green-400 border-green-500/30', icon: <FiCheckCircle /> },
  Cancelled: { color: 'bg-red-500/20 text-red-400 border-red-500/30', icon: <FiXCircle /> },
};

export default function MyServices() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/services/my')
      .then(({ data }) => setRequests(data.requests))
      .catch(() => toast.error('Failed to load requests'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin border-4 border-primary-500 border-t-transparent rounded-full w-12 h-12" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">My Service Requests</h1>
          <p className="text-gray-400 mt-1">{requests.length} request{requests.length !== 1 ? 's' : ''} found</p>
        </div>
        <Link to="/book-service" className="btn-primary flex items-center gap-2">
          <FiPlus /> New Request
        </Link>
      </div>

      {requests.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card text-center py-16">
          <div className="text-6xl mb-4">🔧</div>
          <h2 className="text-xl font-semibold text-white mb-2">No service requests yet</h2>
          <p className="text-gray-400 mb-6">Book your first service request and we'll take care of the rest.</p>
          <Link to="/book-service" className="btn-primary inline-flex items-center gap-2">
            <FiPlus /> Book Service
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {requests.map((r, i) => {
            const status = STATUS_CONFIG[r.status] || STATUS_CONFIG.Pending;
            return (
              <motion.div key={r._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                className="card hover:border-primary-500/30">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-primary-400 font-mono text-sm font-semibold">{r.ticketId}</span>
                      <span className={`badge border ${status.color} flex items-center gap-1`}>
                        {status.icon} {r.status}
                      </span>
                      <span className="badge bg-white/5 text-gray-400 border border-white/10">{r.priority}</span>
                    </div>
                    <h3 className="text-white font-semibold">{r.laptopBrand} {r.laptopModel}</h3>
                    <p className="text-gray-400 text-sm mt-0.5">{r.issueType}</p>
                    <p className="text-gray-500 text-xs mt-1 truncate">{r.issueDescription}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-2">
                    {r.estimatedCost && (
                      <span className="text-green-400 font-semibold">₹{r.estimatedCost}</span>
                    )}
                    <p className="text-gray-500 text-xs">{new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                    <Link to={`/my-services/${r._id}`} className="btn-outline text-sm py-1.5 px-3 flex items-center gap-1">
                      <FiEye /> View Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
