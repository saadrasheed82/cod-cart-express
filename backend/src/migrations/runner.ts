import sequelize from '../config/database';
import logger from '../utils/logger';
import { Product, GeneratedContent, AffiliateLink, ProcessingLog } from '../models';

export const runMigrations = async (): Promise<void> => {
  try {
    logger.info('Starting database migrations...');

    await sequelize.authenticate();
    logger.info('Database connection established');

    await sequelize.sync({ alter: true });
    logger.info('Database schema synchronized successfully');

    const productCount = await Product.count();
    const contentCount = await GeneratedContent.count();
    const linkCount = await AffiliateLink.count();
    const logCount = await ProcessingLog.count();
    
    logger.info(`Table products: ${productCount} records`);
    logger.info(`Table generated_content: ${contentCount} records`);
    logger.info(`Table affiliate_links: ${linkCount} records`);
    logger.info(`Table processing_logs: ${logCount} records`);

    logger.info('Migrations completed successfully');
  } catch (error) {
    logger.error('Migration failed:', error);
    throw error;
  }
};

if (require.main === module) {
  runMigrations()
    .then(() => {
      logger.info('Migration script completed');
      process.exit(0);
    })
    .catch((error) => {
      logger.error('Migration script failed:', error);
      process.exit(1);
    });
}
