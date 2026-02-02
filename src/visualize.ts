import { error } from "node:console";
import { OnyzeVerseApiClient } from "./api-client";
import { Logger } from "./utils";

/**
 * Visualize the goal map in the console
 */
async function VisualizeMap() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║           🗺️   Map Visualizer  🗺️                        ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
  
  try {
    const apiClient = new OnyzeVerseApiClient();

    Logger.info('Fetching goal map from API...\n');
    const goalMap = await apiClient.fetchGoalMap();

    const grid = goalMap.goal;

    Logger.success(`Goal Map (${grid.length}x${grid[0]?.length || 0}):\n`);

    // Create a visual representation
    console.log('Legend:');
    console.log('  🌌 = Empty space');
    console.log('  🪐 = POLYanet');
    console.log('  🔵 = BLUE SOLoon');
    console.log('  🔴 = RED SOLoon');
    console.log('  🟣 = PURPLE SOLoon');
    console.log('  ⚪ = WHITE SOLoon');
    console.log('  ⬆️ = UP comETH');
    console.log('  ⬇️  = DOWN comETH');
    console.log('  ⬅️  = LEFT comETH');
    console.log('  ➡️  = RIGHT comETH\n');

    console.log('═'.repeat(grid[0]?.length * 2 || 60));

    for (let row = 0; row < grid.length; row++) {
        let rowStr = '';
        for (let col = 0; col < grid[row].length; col++) {
            const cell = grid[row][col];

            if (!cell) {
                rowStr += '🌌';
            } else if (cell === 'POLYANET') {
                rowStr += '🪐';
            } else if (cell === 'BLUE_SOLOON') {
                rowStr += '🔵';
            } else if (cell === 'RED_SOLOON') {
                rowStr += '🔴';
            } else if (cell === 'PURPLE_SOLOON') {
                rowStr += '🟣';
            } else if (cell === 'WHITE_SOLOON') {
                rowStr += '⚪';
            } else if (cell === 'UP_COMETH') {
                rowStr += '⬆️ ';
            } else if (cell === 'DOWN_COMETH') {
                rowStr += '⬇️ ';  
            } else if (cell === 'LEFT_COMETH') {
                rowStr += '⬅️ ';
            } else if (cell === 'RIGHT_COMETH') {
                rowStr += '➡️ ';
            } else {
                rowStr += '❓';
            }
        }
        console.log(rowStr);
    }

    console.log('═'.repeat(grid[0]?.length * 2 || 60));
    console.log('\n✨ This is what your OnyzeVerse should look like!\n');

  } catch (error) {
    Logger.error(`\n❌ Visualization failed: ${error}\n`);
    process.exit(1);
  }
}

VisualizeMap().catch((error) => {
    Logger.error(`Unhandled error: ${error}`);
    process.exit(1);
});
