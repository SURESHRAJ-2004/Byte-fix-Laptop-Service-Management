import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FiUpload, FiX, FiSend } from 'react-icons/fi';
import api from '../api/axios';

const ISSUE_TYPES = [
  'Screen Repair', 'Battery Replacement', 'Keyboard Repair',
  'Software Issue', 'Virus Removal', 'Hardware Upgrade',
  'Data Recovery', 'Motherboard Repair', 'Charging Port Repair', 'Other',
];

export default function BookService() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    laptopBrand: '', laptopModel: '', issueType: '', issueDescription: '', scheduledDate: '',
  });
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    const valid = files.filter((f) => f.size <= 5 * 1024 * 1024);
    if (valid.length < files.length) toast.error('Some files exceed 5MB and were skipped');
    const combined = [...images, ...valid].slice(0, 5);
    setImages(combined);
    setPreviews(combined.map((f) => URL.createObjectURL(f)));
  };

  const removeImage = (i) => {
    setImages(images.filter((_, idx) => idx !== i));
    setPreviews(previews.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.laptopBrand || !form.laptopModel || !form.issueType || !form.issueDescription)
      return toast.error('Please fill all required fields');
    if (form.issueDescription.length < 10)
      return toast.error('Issue description must be at least 10 characters');

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => v && fd.append(k, v));
      images.forEach((img) => fd.append('images', img));

      const { data } = await api.post('/services', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success(`Service booked! Ticket: ${data.request.ticketId}`);
      navigate('/my-services');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to book service');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-white mb-2">Book a Service</h1>
          <p className="text-gray-400">Fill in the details and our team will get in touch shortly.</p>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-6">
          {/* Laptop Info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Laptop Brand <span className="text-red-400">*</span></label>
              <input name="laptopBrand" value={form.laptopBrand} onChange={handleChange}
                placeholder="e.g. Dell, HP, Lenovo" className="input" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1.5">Laptop Model <span className="text-red-400">*</span></label>
              <input name="laptopModel" value={form.laptopModel} onChange={handleChange}
                placeholder="e.g. Inspiron 15 3000" className="input" required />
            </div>
          </div>

          {/* Issue Type */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Issue Type <span className="text-red-400">*</span></label>
            <select name="issueType" value={form.issueType} onChange={handleChange} className="input" required>
              <option value="" disabled className="bg-dark-200">Select issue type...</option>
              {ISSUE_TYPES.map((t) => (
                <option key={t} value={t} className="bg-dark-200">{t}</option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Issue Description <span className="text-red-400">*</span></label>
            <textarea name="issueDescription" value={form.issueDescription} onChange={handleChange}
              rows={4} placeholder="Describe the problem in detail..." className="input resize-none" required />
            <p className="text-gray-500 text-xs mt-1">{form.issueDescription.length}/1000 characters (min. 10)</p>
          </div>

          {/* Scheduled Date */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Preferred Date (optional)</label>
            <input name="scheduledDate" type="date" value={form.scheduledDate} onChange={handleChange}
              min={new Date().toISOString().split('T')[0]} className="input" />
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1.5">Upload Photos (max 5, 5MB each)</label>
            <label className="flex flex-col items-center justify-center border-2 border-dashed border-white/20 rounded-xl p-6 cursor-pointer hover:border-primary-500/50 hover:bg-white/5 transition-all">
              <FiUpload className="text-primary-400 text-3xl mb-2" />
              <span className="text-gray-400 text-sm">Click to upload images</span>
              <input type="file" multiple accept="image/*" className="hidden" onChange={handleImageChange} />
            </label>
            {previews.length > 0 && (
              <div className="grid grid-cols-5 gap-2 mt-3">
                {previews.map((p, i) => (
                  <div key={i} className="relative group">
                    <img src={p} alt="" className="w-full h-16 object-cover rounded-lg" />
                    <button type="button" onClick={() => removeImage(i)}
                      className="absolute -top-1.5 -right-1.5 bg-red-500 rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiX size={10} className="text-white" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full flex items-center justify-center gap-2">
            {loading ? <span className="animate-spin border-2 border-white border-t-transparent rounded-full w-5 h-5" /> : <><FiSend /> Submit Service Request</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
