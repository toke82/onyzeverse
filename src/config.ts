import dotenv from 'dotenv';

// Load enviroment variables
dotenv.config();

export const config = {
    userId: process.env.USER_ID || '',
    apiBaseUrl: process.env.API_BASE_URL || 'https://onyzeverse.vercel.app/api',
    rateLimitDelayMs: parseInt(process.env.RATE_LIMIT_DELAY_MS || '1000', 10),
    maxRetries: parseInt(process.env.MAX_RETRIES || '3', 10),
    retryDelayMs: parseInt(process.env.RETRY_DELAY_MS || '2000', 10),
};

// Validate configuration
if (!config.userId) {
    throw new Error('USER_ID is required in env. file');
}

export default config;