const express = require('express');
const router = express.Router();
const {
  createServiceRequest,
  getMyRequests,
  getServiceRequest,
  cancelRequest,
} = require('../controllers/serviceController');
const { protect } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', protect, upload.array('images', 5), createServiceRequest);
router.get('/my', protect, getMyRequests);
router.get('/:id', protect, getServiceRequest);
router.put('/:id/cancel', protect, cancelRequest);

module.exports = router;
