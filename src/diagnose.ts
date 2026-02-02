import axios from 'axios';
import config from './config';
import { Logger } from './utils';

/**
 * Diagnose script to test API connectivity
 */
async function diagnoseAPI() {
      console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║           🔍  API Diagnostics  🔍                        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);

    Logger.info(`Testing connection to: ${config.apiBaseUrl}\n`);

    // Test 1: Check goal map endpoint
    try {
        Logger.info('Test 1: Fetching goal map...');

        const goalUrl =  `${config.apiBaseUrl}/map/${config.userId}/goal`;
        Logger.debug(`URL: ${goalUrl}`);

        const response = await axios.get(goalUrl, {
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'OnyzeVerse-Builder/1.0',
            },
            timeout: 10000,
        });

        Logger.success(`✓ Goal map endpoint accessible`);
        Logger.debug(`Status: ${response.status} ${response.statusText}`);
        Logger.debug(`Content-Type: ${response.headers['content-type']}`);

        if (response.data && response.data.goal) {
            const rows = response.data.goal.length;
            const cols = response.data.goal[0]?.length || 0;
            Logger.success(`✓ Goal map data received: ${rows}x${cols} grid`);

            // Count entities
            let entityCount = 0;
            response.data.goal.forEach((row: any[]) => {
                row.forEach((cell: any) => {
                    if (cell) entityCount++;
                });
            });
            Logger.info(`Found ${entityCount} entities in goal map`);
        }
    } catch (error: any) {
        Logger.error(`✗ Goal map endpoint failed`);
        if (error.response) {
            Logger.error(`Status: ${error.response.status}`);
            Logger.error(`Data: ${JSON.stringify(error.response.data)}`);
        } else if (error.request) {
            Logger.error('No response received from server');
        } else {
            Logger.error(`Error: ${error.message}`);
        }
        process.exit(1);
    }

    // Test 2: Network connectivity
    try {
        Logger.info('\nTest 2: Testing network connectivity...');

        await axios.get('https://www.google.com', { timeout: 5000 });
        Logger.success('✓ Network connectivity OK');        
    } catch (error) {
        Logger.error('✗ Network connectivity issue');
        Logger.error('Please check your internet connection');
        process.exit(1);
    }

    // Summary
    console.log('\n' + '═'.repeat(59));
    Logger.success('\n✅ All diagnostic tests passed!');
    Logger.info('Your configuration:');
    console.log(`   User ID:    ${config.userId}`);
    console.log(`   API URL:    ${config.apiBaseUrl}`);
    console.log(`   Rate Limit: ${config.rateLimitDelayMs}ms`);
    console.log(`   Max Retries: ${config.maxRetries}`);

    Logger.info('\n🚀 You\'re ready to build your OnyzeVerse!');
    Logger.info('Run: npm start\n');
}

diagnoseAPI().catch((error) => {
    Logger.error(`Diagnostic failed: ${error}`);
    process.exit(1);
});