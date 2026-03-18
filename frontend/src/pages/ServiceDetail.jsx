import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiArrowLeft, FiClock, FiDollarSign, FiAlertTriangle } from 'react-icons/fi';
import api from '../api/axios';

const STATUS_STEPS = ['Pending', 'In Progress', 'Diagnosed', 'Repaired', 'Completed'];

const STATUS_COLOR = {
  Pending: 'text-yellow-400', 'In Progress': 'text-blue-400',
  Diagnosed: 'text-purple-400', Repaired: 'text-cyan-400',
  Completed: 'text-green-400', Cancelled: 'text-red-400',
};

export default function ServiceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    api.get(`/services/${id}`)
      .then(({ data }) => setRequest(data.request))
      .catch(() => { toast.error('Request not found'); navigate('/my-services'); })
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    if (!confirm('Cancel this service request?')) return;
    setCancelling(true);
    try {
      const { data } = await api.put(`/services/${id}/cancel`);
      setRequest(data.request);
      toast.success('Request cancelled');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to cancel');
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center min-h-[60vh]">
      <div className="animate-spin border-4 border-primary-500 border-t-transparent rounded-full w-12 h-12" />
    </div>;
  }

  if (!request) return null;

  const currentStep = STATUS_STEPS.indexOf(request.status);
  const isCancelled = request.status === 'Cancelled';

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <Link to="/my-services" className="flex items-center gap-2 text-gray-400 hover:text-primary-400 mb-8 transition-colors">
        <FiArrowLeft /> Back to My Requests
      </Link>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
        {/* Header */}
        <div className="card">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="text-primary-400 font-mono text-lg font-bold">{request.ticketId}</span>
              <h1 className="text-2xl font-bold text-white mt-1">{request.laptopBrand} {request.laptopModel}</h1>
              <p className="text-gray-400 mt-1">{request.issueType}</p>
            </div>
            <div className="text-right">
              <span className={`text-lg font-bold ${STATUS_COLOR[request.status]}`}>{request.status}</span>
              <p className="text-gray-500 text-xs mt-1">{new Date(request.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
          </div>
        </div>

        {/* Progress Tracker */}
        {!isCancelled && (
          <div className="card">
            <h2 className="text-white font-semibold mb-6">Progress Tracker</h2>
            <div className="relative">
              <div className="absolute top-4 left-4 right-4 h-0.5 bg-white/10" />
              <div
                className="absolute top-4 left-4 h-0.5 bg-primary-500 transition-all duration-700"
                style={{ width: currentStep >= 0 ? `${(currentStep / (STATUS_STEPS.length - 1)) * 100}%` : '0%' }}
              />
              <div className="relative flex justify-between">
                {STATUS_STEPS.map((s, i) => (
                  <div key={s} className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-xs font-bold z-10 transition-all
                      ${i <= currentStep ? 'bg-primary-600 border-primary-400 text-white' : 'bg-dark-200 border-white/20 text-gray-500'}`}>
                      {i < currentStep ? '✓' : i + 1}
                    </div>
                    <span className={`text-xs mt-2 text-center max-w-[60px] leading-tight ${i <= currentStep ? 'text-primary-400' : 'text-gray-500'}`}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {request.estimatedCost && (
            <div className="card">
              <div className="flex items-center gap-2 text-gray-400 mb-1 text-sm"><FiDollarSign className="text-green-400" /> Estimated Cost</div>
              <p className="text-2xl font-bold text-green-400">₹{request.estimatedCost}</p>
            </div>
          )}
          {request.estimatedDays && (
            <div className="card">
              <div className="flex items-center gap-2 text-gray-400 mb-1 text-sm"><FiClock className="text-blue-400" /> Estimated Days</div>
              <p className="text-2xl font-bold text-blue-400">{request.estimatedDays} day{request.estimatedDays !== 1 ? 's' : ''}</p>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="card">
          <h2 className="text-white font-semibold mb-3">Issue Description</h2>
          <p className="text-gray-400 leading-relaxed">{request.issueDescription}</p>
        </div>

        {/* Technician Notes */}
        {request.technicianNotes && (
          <div className="card border-primary-500/30">
            <h2 className="text-white font-semibold mb-3">Technician Notes</h2>
            <p className="text-gray-300 leading-relaxed">{request.technicianNotes}</p>
          </div>
        )}

        {/* Images */}
        {request.images?.length > 0 && (
          <div className="card">
            <h2 className="text-white font-semibold mb-3">Uploaded Images</h2>
            <div className="grid grid-cols-3 gap-3">
              {request.images.map((img, i) => (
                <a key={i} href={`http://localhost:5000${img}`} target="_blank" rel="noopener noreferrer">
                  <img src={`http://localhost:5000${img}`} alt={`Issue ${i + 1}`} className="rounded-xl w-full h-28 object-cover hover:opacity-80 transition-opacity" />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Status History */}
        {request.statusHistory?.length > 0 && (
          <div className="card">
            <h2 className="text-white font-semibold mb-4">Status History</h2>
            <div className="space-y-3">
              {[...request.statusHistory].reverse().map((h, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-2 h-2 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
                  <div>
                    <span className="text-white text-sm font-medium">{h.status}</span>
                    {h.note && <p className="text-gray-400 text-xs mt-0.5">{h.note}</p>}
                    <p className="text-gray-600 text-xs mt-0.5">{new Date(h.date).toLocaleString('en-IN')}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Cancel */}
        {!['Completed', 'Cancelled'].includes(request.status) && (
          <button onClick={handleCancel} disabled={cancelling}
            className="flex items-center gap-2 text-red-400 border border-red-400/30 hover:bg-red-400/10 py-2.5 px-5 rounded-xl transition-all">
            {cancelling ? <span className="animate-spin border-2 border-red-400 border-t-transparent rounded-full w-4 h-4" /> : <FiAlertTriangle />}
            Cancel Request
          </button>
        )}
      </motion.div>
    </div>
  );
}
