import Enquiry from '../models/Enquiry.js';
import Employee from '../models/Employee.js';

export const createEnquiry = async (req, res) => {
  try {
    const { name, email, course } = req.body;
    const enquiry = await Enquiry.create({ name, email, course });
    res.status(201).json({ message: "Enquiry submitted successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Error submitting enquiry", error: error.message });
  }
};

export const getPublicEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({ where: { claimedBy: null } });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching enquiries", error: error.message });
  }
};

export const claimEnquiry = async (req, res) => {
  try {
    const enquiry = await Enquiry.findByPk(req.params.id);
    if (!enquiry) return res.status(404).json({ message: "Enquiry not found" });
    if (enquiry.claimedBy) return res.status(400).json({ message: "Already claimed" });

    enquiry.claimedBy = req.user.id;
    await enquiry.save();
    res.json({ message: "Enquiry claimed successfully", enquiry });
  } catch (error) {
    res.status(500).json({ message: "Error claiming enquiry", error: error.message });
  }
};

export const getMyEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.findAll({ where: { claimedBy: req.user.id } });
    res.json(enquiries);
  } catch (error) {
    res.status(500).json({ message: "Error fetching private enquiries", error: error.message });
  }
};
