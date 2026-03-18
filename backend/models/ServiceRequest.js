const mongoose = require('mongoose');

const serviceRequestSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ticketId: {
      type: String,
      unique: true,
    },
    laptopBrand: {
      type: String,
      required: [true, 'Laptop brand is required'],
      trim: true,
    },
    laptopModel: {
      type: String,
      required: [true, 'Laptop model is required'],
      trim: true,
    },
    issueType: {
      type: String,
      required: [true, 'Issue type is required'],
      enum: [
        'Screen Repair',
        'Battery Replacement',
        'Keyboard Repair',
        'Software Issue',
        'Virus Removal',
        'Hardware Upgrade',
        'Data Recovery',
        'Motherboard Repair',
        'Charging Port Repair',
        'Other',
      ],
    },
    issueDescription: {
      type: String,
      required: [true, 'Issue description is required'],
      minlength: 10,
      maxlength: 1000,
    },
    images: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ['Pending', 'In Progress', 'Diagnosed', 'Repaired', 'Completed', 'Cancelled'],
      default: 'Pending',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High', 'Urgent'],
      default: 'Medium',
    },
    estimatedCost: {
      type: Number,
      default: null,
    },
    estimatedDays: {
      type: Number,
      default: null,
    },
    technicianNotes: {
      type: String,
      default: '',
    },
    scheduledDate: {
      type: Date,
      default: null,
    },
    completedDate: {
      type: Date,
      default: null,
    },
    statusHistory: [
      {
        status: String,
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        note: String,
        date: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// Auto-generate ticket ID
serviceRequestSchema.pre('save', async function (next) {
  if (!this.ticketId) {
    const count = await mongoose.model('ServiceRequest').countDocuments();
    this.ticketId = `BF-${String(count + 1).padStart(4, '0')}`;
  }
  next();
});

module.exports = mongoose.model('ServiceRequest', serviceRequestSchema);
