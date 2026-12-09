import { Router } from 'express';
import Application, { STATUSES } from '../models/Application.js';
import Company from '../models/Company.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.use(requireAuth);

function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function byDeadline(direction) {
  return (a, b) => {
    if (!a.deadline && !b.deadline) return 0;
    if (!a.deadline) return 1;
    if (!b.deadline) return -1;
    return direction * (a.deadline - b.deadline);
  };
}

router.get('/', async (req, res) => {
  const { q, status, sort } = req.query;
  const filter = { user: req.user._id };

  if (status) {
    if (!STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Status is not valid' });
    }
    filter.status = status;
  }

  if (q) {
    const regex = new RegExp(escapeRegex(q), 'i');
    const companies = await Company.find({ name: regex }).select('_id');
    filter.$or = [{ position: regex }, { company: { $in: companies.map((c) => c._id) } }];
  }

  const applications = await Application.find(filter)
    .populate('company', 'name city')
    .sort({ createdAt: -1 });

  if (sort === 'deadline') applications.sort(byDeadline(1));
  if (sort === '-deadline') applications.sort(byDeadline(-1));

  res.json(applications);
});

router.get('/:id', async (req, res) => {
  const application = await Application.findOne({
    _id: req.params.id,
    user: req.user._id,
  }).populate('company', 'name city');

  if (!application) {
    return res.status(404).json({ message: 'Application not found' });
  }
  res.json(application);
});

router.post('/', async (req, res) => {
  const { company, position, appliedAt, deadline, status, postingUrl, notes } = req.body;

  if (!company || !(await Company.exists({ _id: company, status: 'approved' }))) {
    return res.status(400).json({ message: 'Please choose a valid company' });
  }

  const application = await Application.create({
    user: req.user._id,
    company,
    position,
    appliedAt,
    deadline,
    status,
    postingUrl,
    notes,
  });

  await application.populate('company', 'name city');
  res.status(201).json(application);
});

export default router;