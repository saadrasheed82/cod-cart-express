import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(__dirname, '../../.env') });

interface Config {
  env: string;
  port: number;
  database: {
    url: string;
    host: string;
    port: number;
    name: string;
    user: string;
    password: string;
  };
  amazon: {
    apiKey: string;
    affiliateId: string;
    associateTag: string;
  };
  openai: {
    apiKey: string;
  };
  replicate: {
    apiToken: string;
  };
  logging: {
    level: string;
  };
}

const config: Config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '5000', 10),
  database: {
    url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/cod_cart_affiliate',
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432', 10),
    name: process.env.DB_NAME || 'cod_cart_affiliate',
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
  },
  amazon: {
    apiKey: process.env.AMAZON_API_KEY || '',
    affiliateId: process.env.AMAZON_AFFILIATE_ID || '',
    associateTag: process.env.AMAZON_ASSOCIATE_TAG || '',
  },
  openai: {
    apiKey: process.env.OPENAI_API_KEY || '',
  },
  replicate: {
    apiToken: process.env.REPLICATE_API_TOKEN || '',
  },
  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },
};

export default config;
