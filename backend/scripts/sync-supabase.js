const { sequelize } = require('../src/models');
const logger = require('../src/utils/logger');

const syncDatabase = async () => {
  try {
    logger.info('Starting database synchronization with Supabase...');
    await sequelize.authenticate();
    logger.info('Connection to Supabase established successfully.');

    // sync({ alter: true }) will create tables if they don't exist and update them if they do
    await sequelize.sync({ alter: true });
    logger.info('Database synchronization complete. All tables created.');
    process.exit(0);
  } catch (error) {
    logger.error('Error synchronizing database:', error);
    process.exit(1);
  }
};

syncDatabase();
