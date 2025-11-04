import express from 'express';
import Enquiry from '../models/Enquiry.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

/**
 * Public form API (accessible without auth)
 * POST /api/enquiries/public
 * body: { name, email, courseInterest, phone, notes }
 */
router.post('/public', async (req, res) => {
  try {
    const { name, email, courseInterest, phone, notes } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'name and email are required' });
    const enquiry = await Enquiry.create({ name, email, courseInterest, phone, notes });
    res.status(201).json(enquiry);
  } catch (err) {
    res.status(500).json({ message: 'Could not create enquiry', error: err.message });
  }
});

/**
 * Get unclaimed leads (Public enquiries)
 * Protected (only employees)
 * GET /api/enquiries/unclaimed
 */
router.get('/unclaimed', authenticate, async (req, res) => {
  try {
    const unclaimed = await Enquiry.findAll({ where: { isClaimed: false }, order: [['createdAt', 'DESC']] });
    res.json(unclaimed);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch', error: err.message });
  }
});

/**
 * Claim a lead
 * Protected
 * POST /api/enquiries/:id/claim
 */
router.post('/:id/claim', authenticate, async (req, res) => {
  try {
    const id = req.params.id;
    const enquiry = await Enquiry.findByPk(id);
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found' });
    if (enquiry.isClaimed) return res.status(400).json({ message: 'Already claimed' });

    enquiry.isClaimed = true;
    enquiry.claimedById = req.user.id;
    await enquiry.save();
    res.json({ message: 'Enquiry claimed', enquiry });
  } catch (err) {
    res.status(500).json({ message: 'Claim failed', error: err.message });
  }
});

/**
 * Get leads claimed by logged-in user
 * GET /api/enquiries/claimed
 */
router.get('/claimed', authenticate, async (req, res) => {
  try {
    const claimed = await Enquiry.findAll({
      where: { isClaimed: true, claimedById: req.user.id },
      order: [['updatedAt', 'DESC']]
    });
    res.json(claimed);
  } catch (err) {
    res.status(500).json({ message: 'Could not fetch claimed', error: err.message });
  }
});

export default router;
