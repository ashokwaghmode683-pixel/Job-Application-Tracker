import mongoose from 'mongoose';
import Application from '../models/Application.js';

const validId = (id) => mongoose.isValidObjectId(id);

export async function getApplications(req, res, next) {
  try {
    const { search = '', status = '' } = req.query;
    const filter = {};
    if (status && status !== 'All') filter.status = status;
    if (search.trim()) filter.$or = [
      { company: { $regex: search.trim(), $options: 'i' } },
      { role: { $regex: search.trim(), $options: 'i' } }
    ];
    const applications = await Application.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) { next(error); }
}

export async function createApplication(req, res, next) {
  try {
    const application = await Application.create(req.body);
    res.status(201).json({ success: true, data: application });
  } catch (error) { next(error); }
}

export async function updateApplication(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID' });
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
}

export async function deleteApplication(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid application ID' });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: 'Application not found' });
    res.json({ success: true, message: 'Application deleted successfully' });
  } catch (error) { next(error); }
}

export async function getStats(req, res, next) {
  try {
    const grouped = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const stats = { total: 0, Applied: 0, Interview: 0, Offer: 0, Rejected: 0, Wishlist: 0 };
    for (const item of grouped) { stats[item._id] = item.count; stats.total += item.count; }
    res.json({ success: true, data: stats });
  } catch (error) { next(error); }
}
