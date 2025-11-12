const { Activity, Lead, User } = require('../models');

exports.getActivities = async (req, res) => {
  try {
    const { lead_id } = req.params;

    const lead = await Lead.findByPk(lead_id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    const activities = await Activity.findAll({
      where: { lead_id },
      include: [{ model: User, as: 'creator', attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']]
    });

    res.json({ success: true, data: activities });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createActivity = async (req, res) => {
  try {
    const { lead_id } = req.params;
    const { type, description } = req.body;

    const lead = await Lead.findByPk(lead_id);
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    const activity = await Activity.create({
      lead_id,
      type,
      description,
      created_by: req.user.user_id
    });

    // Emit real-time update
    const io = req.app.get('io');
    io.to(`user_${lead.owner_id}`).emit('activity', {
      lead_id,
      activity
    });

    res.status(201).json({ success: true, data: activity });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
