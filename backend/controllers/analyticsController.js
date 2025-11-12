const { Lead, Activity, User } = require('../models');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

exports.getSummary = async (req, res) => {
  try {
    const where = {};
    
    // Role-based filtering
    if (req.user.role === 'Sales Executive') {
      where.owner_id = req.user.user_id;
    }

    // Leads by status
    const leadsByStatus = await Lead.findAll({
      where,
      attributes: [
        'status',
        [sequelize.fn('COUNT', sequelize.col('lead_id')), 'count']
      ],
      group: ['status']
    });

    // Total leads
    const totalLeads = await Lead.count({ where });

    // Conversion rate
    const closedLeads = await Lead.count({ where: { ...where, status: 'Closed' } });
    const conversionRate = totalLeads > 0 ? ((closedLeads / totalLeads) * 100).toFixed(2) : 0;

    // Recent activities
    const recentActivities = await Activity.findAll({
      limit: 10,
      order: [['createdAt', 'DESC']],
      include: [
        { model: Lead, as: 'lead', where, attributes: ['name'] },
        { model: User, as: 'creator', attributes: ['name'] }
      ]
    });

    // Team performance (for Admin/Manager)
    let teamPerformance = [];
    if (req.user.role !== 'Sales Executive') {
      teamPerformance = await Lead.findAll({
        attributes: [
          'owner_id',
          [sequelize.fn('COUNT', sequelize.col('lead_id')), 'total_leads'],
          [sequelize.fn('COUNT', sequelize.literal("CASE WHEN status = 'Closed' THEN 1 END")), 'closed_leads']
        ],
        include: [{ model: User, as: 'owner', attributes: ['name'] }],
        group: ['owner_id', 'owner.user_id']
      });
    }

    res.json({
      success: true,
      data: {
        leadsByStatus,
        totalLeads,
        conversionRate,
        recentActivities,
        teamPerformance
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
