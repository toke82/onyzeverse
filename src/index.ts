import { OnyzeVerseBuilder } from "./builder";
import { Logger } from "./utils";
import config from "./config";
import { error } from "node:console";

/**
 * Maint entry point for the Onyzeverse Builder
 */
async function main() {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║           🌌  OnyzeVerse Builder  🌌                     ║
║                                                           ║
║     Automated universe creation using the Onyze API       ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);

  Logger.info(`User ID: ${config.userId}`);
  Logger.info(`API Base URL: ${config.apiBaseUrl}\n`);

  const builder = new OnyzeVerseBuilder();

  // Parse command line arguments
  const args = process.argv.slice(2);
  const command = args[0]?.toLowerCase();

  try {
    switch (command) {
        case 'clear':
            Logger.warning('⚠️  This will delete all entities in your current map!');
            await builder.clear();
            break;

        case 'build':
        default:
            await builder.build();
            break;
    }
  } catch (error) {
    Logger.error(`Fatal error: ${error}`);
    process.exit(1);
  }
}

// Run the main function
main().catch((error) => {
    Logger.error(`Unhandled error: ${error}`);
    process.exit(1);
});