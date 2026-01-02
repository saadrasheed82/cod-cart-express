import config from '../config';
import logger from '../utils/logger';

export interface AmazonProductData {
  asin: string;
  title: string;
  description?: string;
  imageUrl?: string;
  price?: number;
  rawData?: any;
}

export class AmazonFetcherService {
  private _apiKey: string;
  private _affiliateId: string;

  constructor() {
    this._apiKey = config.amazon.apiKey;
    this._affiliateId = config.amazon.affiliateId;
  }

  async fetchProductByAsin(asin: string): Promise<AmazonProductData> {
    logger.info(`Fetching product data for ASIN: ${asin}`);
    
    throw new Error('Amazon API integration not yet implemented. This will be added in Phase 2.');
  }

  async searchProducts(query: string, _limit: number = 10): Promise<AmazonProductData[]> {
    logger.info(`Searching for products with query: ${query}`);
    
    throw new Error('Amazon API integration not yet implemented. This will be added in Phase 2.');
  }
}

export default new AmazonFetcherService();
