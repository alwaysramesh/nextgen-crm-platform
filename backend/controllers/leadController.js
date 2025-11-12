const { Lead, User, Activity } = require('../models');
const { Op } = require('sequelize');

exports.getLeads = async (req, res) => {
  try {
    const { page = 1, limit = 10, status, search } = req.query;
    const offset = (page - 1) * limit;

    const where = {};
    
    // Role-based filtering
    if (req.user.role === 'Sales Executive') {
      where.owner_id = req.user.user_id;
    }

    if (status) where.status = status;
    if (search) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${search}%` } },
        { company: { [Op.iLike]: `%${search}%` } },
        { email: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows } = await Lead.findAndCountAll({
      where,
      include: [{ model: User, as: 'owner', attributes: ['user_id', 'name', 'email'] }],
      limit: parseInt(limit),
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      success: true,
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createLead = async (req, res) => {
  try {
    const { name, company, email, phone, lead_source, owner_id } = req.body;
    
    const finalOwnerId = req.user.role === 'Admin' || req.user.role === 'Manager' 
      ? owner_id || req.user.user_id 
      : req.user.user_id;

    const lead = await Lead.create({
      name, company, email, phone, lead_source,
      owner_id: finalOwnerId
    });

    // Create activity
    await Activity.create({
      lead_id: lead.lead_id,
      type: 'Note',
      description: 'Lead created',
      created_by: req.user.user_id
    });

    // Emit notification
    const io = req.app.get('io');
    io.to(`user_${finalOwnerId}`).emit('notification', {
      message: `New lead assigned: ${name}`,
      lead_id: lead.lead_id
    });

    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id, {
      include: [
        { model: User, as: 'owner', attributes: ['user_id', 'name', 'email'] },
        { 
          model: Activity, 
          as: 'activities',
          include: [{ model: User, as: 'creator', attributes: ['name'] }],
          order: [['createdAt', 'DESC']]
        }
      ]
    });

    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    // Check access
    if (req.user.role === 'Sales Executive' && lead.owner_id !== req.user.user_id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json({ success: true, data: lead });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    if (req.user.role === 'Sales Executive' && lead.owner_id !== req.user.user_id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const oldStatus = lead.status;
    await lead.update(req.body);

    // Log status change
    if (req.body.status && oldStatus !== req.body.status) {
      await Activity.create({
        lead_id: lead.lead_id,
        type: 'Status Change',
        description: `Status changed from ${oldStatus} to ${req.body.status}`,
        created_by: req.user.user_id
      });
    }

    res.json({ success: true, data: lead });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByPk(req.params.id);
    
    if (!lead) {
      return res.status(404).json({ error: 'Lead not found' });
    }

    if (req.user.role !== 'Admin') {
      return res.status(403).json({ error: 'Only admins can delete leads' });
    }

    await lead.destroy();
    res.json({ success: true, message: 'Lead deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
