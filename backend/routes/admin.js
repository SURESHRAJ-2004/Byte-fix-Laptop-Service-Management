const express = require('express');
const router = express.Router();
const {
  getAllRequests,
  updateServiceRequest,
  deleteServiceRequest,
  getDashboardStats,
  getAllUsers,
  toggleUserStatus,
} = require('../controllers/serviceController');
const { protect, adminOnly } = require('../middleware/auth');

router.use(protect, adminOnly);

router.get('/stats', getDashboardStats);
router.get('/services', getAllRequests);
router.put('/services/:id', updateServiceRequest);
router.delete('/services/:id', deleteServiceRequest);
router.get('/users', getAllUsers);
router.put('/users/:id/toggle', toggleUserStatus);

module.exports = router;
