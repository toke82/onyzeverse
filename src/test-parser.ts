import { error } from "node:console";
import { OnyzeVerseApiClient } from "./api-client";
import { GoalMapParser } from "./parser";
import { Logger } from "./utils";

/**
 * Test script to verify parsing of the goal map
 */
async function testParser() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║           🧪  Parser Test  🧪                            ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);

  try {
    const apiClient = new OnyzeVerseApiClient();
    const parser = new GoalMapParser();

    // Fetch the goal map
    Logger.info('Fetching goal map from API...');
    const goalMap = await apiClient.fetchGoalMap();

    // Parse it
    Logger.info('Parsing goal map...\n');
    const entities = parser.parse(goalMap);

    // Show detailed statistics
    const stats = {
        polyanets: entities.filter(e => e.type === 'POLYANET').length,
        soloons: {
            total: entities.filter(e => e.type === 'SOLOON').length,
            blue: entities.filter(e => e.type === 'SOLOON' && e.color === 'blue').length,
            red: entities.filter(e => e.type === 'SOLOON' && e.color === 'red').length,
            purple: entities.filter(e => e.type === 'SOLOON' && e.color === 'purple').length,
            white: entities.filter(e => e.type === 'SOLOON' && e.color === 'white').length,
        },
        comeths: {
            total: entities.filter(e => e.type === 'COMETH').length,
            up: entities.filter(e => e.type === 'COMETH' && e.direction === 'up').length,
            down: entities.filter(e => e.type === 'COMETH' && e.direction === 'down').length,
            left: entities.filter(e => e.type === 'COMETH' && e.direction === 'left').length,
            right: entities.filter(e => e.type === 'COMETH' && e.direction === 'right').length,
        }
    };

    Logger.success('\n✅ PARSING TEST PASSED!\n');

    console.log('📊 Detailed Statistics:');
    console.log('═══════════════════════════════════════');
    console.log(`\n🪐 POLYanets: ${stats.polyanets}`);

    console.log(`\n🌕 SOLoons: ${stats.soloons.total}`);
    console.log(`   - Blue:   ${stats.soloons.blue}`);
    console.log(`   - Red:    ${stats.soloons.red}`);
    console.log(`   - Purple: ${stats.soloons.purple}`);
    console.log(`   - White:  ${stats.soloons.white}`);

    console.log(`\n☄️  comETHs: ${stats.comeths.total}`);
    console.log(`   - Up:     ${stats.comeths.up}`);
    console.log(`   - Down:   ${stats.comeths.down}`);
    console.log(`   - Left:   ${stats.comeths.left}`);
    console.log(`   - Right:  ${stats.comeths.right}`);

    console.log(`\n📦 Total entities: ${entities.length}\n`);

    // Show sample entities
    Logger.info('Sample entities (first 10):');
    console.log('═══════════════════════════════════════');
    entities.slice(0, 10).forEach((entity, i) => {
        if (entity.type === 'POLYANET') {
            console.log(`${i + 1}. 🪐 POLYanet at (${entity.row}, ${entity.column})`);
        } else if (entity.type === 'SOLOON') {
            console.log(`${i + 1}. 🌕 ${entity.color.toUpperCase()} SOLoon at (${entity.row}, ${entity.column})`);
        } else if (entity.type === 'COMETH') {
             console.log(`${i + 1}. ☄️  ${entity.direction.toUpperCase()} comETH at (${entity.row}, ${entity.column})`);
        }
    });

    console.log('\n✨ Parser is working correctly! You can now run "npm start" to build your OnyzeVerse.\n');

  } catch (error) {
    Logger.error(`\n❌ TEST FAILED: ${error}\n`);
    process.exit(1);
  }
}

testParser().catch((error) => {
    Logger.error(`Unhandled error: ${error}`);
    process.exit(1);
});