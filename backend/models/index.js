const User = require('./User');
const Lead = require('./Lead');
const Activity = require('./Activity');
const Notification = require('./Notification');

// Associations
User.hasMany(Lead, { foreignKey: 'owner_id', as: 'leads' });
Lead.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

Lead.hasMany(Activity, { foreignKey: 'lead_id', as: 'activities' });
Activity.belongsTo(Lead, { foreignKey: 'lead_id', as: 'lead' });

User.hasMany(Activity, { foreignKey: 'created_by', as: 'activities' });
Activity.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(Notification, { foreignKey: 'user_id', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

module.exports = {
  User,
  Lead,
  Activity,
  Notification
};
