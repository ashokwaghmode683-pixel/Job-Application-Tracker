import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 100 },
  role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 120 },
  status: { type: String, enum: ['Applied', 'Interview', 'Offer', 'Rejected', 'Wishlist'], default: 'Applied' },
  appliedDate: { type: Date, default: Date.now },
  jobUrl: { type: String, trim: true, default: '' },
  notes: { type: String, trim: true, maxlength: 1000, default: '' }
}, { timestamps: true });

export default mongoose.model('Application', applicationSchema);
