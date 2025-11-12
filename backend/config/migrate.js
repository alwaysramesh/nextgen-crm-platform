require('dotenv').config();
const sequelize = require('./database');
const models = require('../models');

async function migrate() {
  try {
    await sequelize.authenticate();
    console.log('Database connected');

    await sequelize.sync({ force: false, alter: true });
    console.log('Database synchronized');

    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrate();
