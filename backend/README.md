# Amazon Affiliate Automation Backend

Backend server for the Amazon affiliate automation engine that powers the COD Cart Express project.

## Features

- **Express.js** server with TypeScript
- **PostgreSQL** database with Sequelize ORM
- **RESTful API** endpoints
- **Structured logging** with Winston
- **Error handling** middleware
- **CORS** configuration
- **Database migrations** support
- **Hot-reload** development environment

## Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v14 or higher)
- npm or yarn

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Create PostgreSQL database:
```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE cod_cart_affiliate;

# Exit psql
\q
```

4. Run database migrations:
```bash
npm run build
npm run migrate
```

## Development

Start the development server with hot-reload:

```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/health` - Check server and database health
- **GET** `/api/status` - Get server status information

### Example Response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-02T12:00:00.000Z",
  "database": "connected",
  "environment": "development"
}
```

## Database Schema

### Tables

#### products
- `id` (INTEGER, PRIMARY KEY)
- `amazon_asin` (STRING, UNIQUE)
- `title` (STRING)
- `description` (TEXT, nullable)
- `original_image_url` (STRING, nullable)
- `price` (DECIMAL, nullable)
- `source_data` (JSONB, nullable)
- `created_at` (DATE)
- `updated_at` (DATE)

#### generated_content
- `id` (INTEGER, PRIMARY KEY)
- `product_id` (INTEGER, FOREIGN KEY -> products.id)
- `blog_post` (TEXT, nullable)
- `generated_images` (ARRAY, nullable)
- `affiliate_link` (STRING, nullable)
- `status` (ENUM: pending, processing, completed, failed)
- `created_at` (DATE)
- `updated_at` (DATE)

#### affiliate_links
- `id` (INTEGER, PRIMARY KEY)
- `product_id` (INTEGER, FOREIGN KEY -> products.id)
- `amazon_url` (STRING)
- `affiliate_url` (STRING)
- `click_count` (INTEGER)
- `created_at` (DATE)
- `updated_at` (DATE)

#### processing_logs
- `id` (INTEGER, PRIMARY KEY)
- `product_id` (INTEGER, FOREIGN KEY -> products.id)
- `stage` (STRING)
- `status` (ENUM: pending, processing, completed, failed)
- `error_message` (TEXT, nullable)
- `created_at` (DATE)
- `updated_at` (DATE)

## Project Structure

```
/backend
├── src
│   ├── config         # Configuration files
│   │   ├── index.ts   # Main config loader
│   │   └── database.ts # Database connection
│   ├── models         # Database models (Sequelize)
│   │   ├── Product.ts
│   │   ├── GeneratedContent.ts
│   │   ├── AffiliateLink.ts
│   │   ├── ProcessingLog.ts
│   │   └── index.ts
│   ├── routes         # API routes
│   │   ├── health.ts
│   │   └── index.ts
│   ├── services       # Business logic services
│   │   ├── amazonFetcher.ts
│   │   └── index.ts
│   ├── middleware     # Express middleware
│   │   ├── errorHandler.ts
│   │   ├── requestLogger.ts
│   │   └── index.ts
│   ├── utils          # Utility functions
│   │   ├── logger.ts
│   │   └── index.ts
│   ├── queue          # Job queue processing (future)
│   ├── migrations     # Database migration scripts
│   │   └── runner.ts
│   ├── app.ts         # Express app setup
│   └── index.ts       # Server entry point
├── logs               # Application logs (auto-generated)
├── dist               # Compiled JavaScript (auto-generated)
├── .env               # Environment variables
├── .env.example       # Environment variables template
├── .gitignore         # Git ignore rules
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
├── nodemon.json       # Nodemon configuration
└── README.md          # This file
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment (development/production) | development |
| `PORT` | Server port | 5000 |
| `DATABASE_URL` | PostgreSQL connection string | - |
| `DB_HOST` | Database host | localhost |
| `DB_PORT` | Database port | 5432 |
| `DB_NAME` | Database name | cod_cart_affiliate |
| `DB_USER` | Database user | postgres |
| `DB_PASSWORD` | Database password | - |
| `AMAZON_API_KEY` | Amazon API key | - |
| `AMAZON_AFFILIATE_ID` | Amazon affiliate ID | - |
| `AMAZON_ASSOCIATE_TAG` | Amazon associate tag | - |
| `OPENAI_API_KEY` | OpenAI API key (Phase 2) | - |
| `REPLICATE_API_TOKEN` | Replicate API token (Phase 2) | - |
| `LOG_LEVEL` | Logging level | info |

## Scripts

- `npm run dev` - Start development server with hot-reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server
- `npm run migrate` - Run database migrations
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Testing

Health check:
```bash
curl http://localhost:5000/health
```

Status endpoint:
```bash
curl http://localhost:5000/api/status
```

## Production Deployment

1. Build the project:
```bash
npm run build
```

2. Set environment to production:
```bash
export NODE_ENV=production
```

3. Run migrations:
```bash
npm run migrate
```

4. Start the server:
```bash
npm start
```

## Logging

Logs are stored in the `logs/` directory:
- `combined.log` - All logs
- `error.log` - Error logs only

Console output is colorized for development.

## Future Enhancements

- Amazon API integration
- OpenAI content generation
- Replicate image generation
- Job queue system
- API authentication
- Rate limiting
- Caching layer
- Unit and integration tests

## License

ISC
