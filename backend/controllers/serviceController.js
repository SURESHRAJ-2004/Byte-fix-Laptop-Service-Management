const ServiceRequest = require('../models/ServiceRequest');
const { sendEmail, bookingConfirmationEmail, statusUpdateEmail } = require('../utils/sendEmail');
const User = require('../models/User');

// @desc   Create service request
// @route  POST /api/services
const createServiceRequest = async (req, res) => {
  try {
    const { laptopBrand, laptopModel, issueType, issueDescription, scheduledDate } = req.body;
    const images = req.files ? req.files.map((f) => `/uploads/${f.filename}`) : [];

    const request = await ServiceRequest.create({
      user: req.user._id,
      laptopBrand,
      laptopModel,
      issueType,
      issueDescription,
      images,
      scheduledDate: scheduledDate || null,
      statusHistory: [{ status: 'Pending', updatedBy: req.user._id, note: 'Service request created' }],
    });

    // Email notification
    const populated = await request.populate('user');
    sendEmail(bookingConfirmationEmail(req.user, populated));

    res.status(201).json({ success: true, message: 'Service request created', request: populated });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get logged-in user's service requests
// @route  GET /api/services/my
const getMyRequests = async (req, res) => {
  try {
    const requests = await ServiceRequest.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .populate('user', 'name email phone');
    res.json({ success: true, count: requests.length, requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get single service request
// @route  GET /api/services/:id
const getServiceRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findById(req.params.id).populate('user', 'name email phone');
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });

    // Allow owner or admin
    if (request.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }
    res.json({ success: true, request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Cancel service request (user)
// @route  PUT /api/services/:id/cancel
const cancelRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    if (request.user.toString() !== req.user._id.toString())
      return res.status(403).json({ success: false, message: 'Access denied' });
    if (['Completed', 'Cancelled'].includes(request.status))
      return res.status(400).json({ success: false, message: 'Cannot cancel this request' });

    request.status = 'Cancelled';
    request.statusHistory.push({ status: 'Cancelled', updatedBy: req.user._id, note: 'Cancelled by user' });
    await request.save();
    res.json({ success: true, message: 'Request cancelled', request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// ─── ADMIN CONTROLLERS ────────────────────────────────────────────────────────

// @desc   Get all service requests (admin)
// @route  GET /api/admin/services
const getAllRequests = async (req, res) => {
  try {
    const { status, page = 1, limit = 10, search } = req.query;
    const query = {};
    if (status) query.status = status;

    const requests = await ServiceRequest.find(query)
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await ServiceRequest.countDocuments(query);
    res.json({ success: true, total, page: Number(page), requests });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Update service request (admin)
// @route  PUT /api/admin/services/:id
const updateServiceRequest = async (req, res) => {
  try {
    const { status, priority, estimatedCost, estimatedDays, technicianNotes } = req.body;
    const request = await ServiceRequest.findById(req.params.id).populate('user');
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });

    const prevStatus = request.status;

    if (status) request.status = status;
    if (priority) request.priority = priority;
    if (estimatedCost !== undefined) request.estimatedCost = estimatedCost;
    if (estimatedDays !== undefined) request.estimatedDays = estimatedDays;
    if (technicianNotes !== undefined) request.technicianNotes = technicianNotes;
    if (status === 'Completed') request.completedDate = new Date();

    if (status && status !== prevStatus) {
      request.statusHistory.push({
        status,
        updatedBy: req.user._id,
        note: technicianNotes || `Status updated to ${status}`,
      });
      // Send email
      sendEmail(statusUpdateEmail(request.user, request));
    }

    await request.save();
    res.json({ success: true, message: 'Request updated', request });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Delete service request (admin)
// @route  DELETE /api/admin/services/:id
const deleteServiceRequest = async (req, res) => {
  try {
    const request = await ServiceRequest.findByIdAndDelete(req.params.id);
    if (!request) return res.status(404).json({ success: false, message: 'Request not found' });
    res.json({ success: true, message: 'Request deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get dashboard stats (admin)
// @route  GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const totalRequests = await ServiceRequest.countDocuments();
    const pending = await ServiceRequest.countDocuments({ status: 'Pending' });
    const inProgress = await ServiceRequest.countDocuments({ status: 'In Progress' });
    const completed = await ServiceRequest.countDocuments({ status: 'Completed' });
    const cancelled = await ServiceRequest.countDocuments({ status: 'Cancelled' });
    const totalUsers = await User.countDocuments({ role: 'user' });

    // Monthly breakdown (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    const monthly = await ServiceRequest.aggregate([
      { $match: { createdAt: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    // By issue type
    const byIssueType = await ServiceRequest.aggregate([
      { $group: { _id: '$issueType', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    const recentRequests = await ServiceRequest.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .populate('user', 'name email');

    res.json({
      success: true,
      stats: { totalRequests, pending, inProgress, completed, cancelled, totalUsers },
      monthly,
      byIssueType,
      recentRequests,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Get all users (admin)
// @route  GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const users = await User.find({ role: 'user' })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    const total = await User.countDocuments({ role: 'user' });
    res.json({ success: true, total, users });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// @desc   Toggle user active status (admin)
// @route  PUT /api/admin/users/:id/toggle
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    user.isActive = !user.isActive;
    await user.save();
    res.json({ success: true, message: `User ${user.isActive ? 'activated' : 'deactivated'}`, user });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

module.exports = {
  createServiceRequest,
  getMyRequests,
  getServiceRequest,
  cancelRequest,
  getAllRequests,
  updateServiceRequest,
  deleteServiceRequest,
  getDashboardStats,
  getAllUsers,
  toggleUserStatus,
};
