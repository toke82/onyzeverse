import { OnyzeVerseApiClient } from "./api-client";
import { GoalMapParser } from "./parser";
import { CelestialEntity } from "./types";
import { Logger } from "./utils";

/**
 * Main orchestrator for building the OnyzeVerse
 */
export class OnyzeVerseBuilder {
    private apiClient: OnyzeVerseApiClient;
    private parser: GoalMapParser;

    constructor() {
        this.apiClient = new OnyzeVerseApiClient();
        this.parser = new GoalMapParser();
    }

    /**
     * Create a single entity based on its type
     */
    private async createEntity(entity: CelestialEntity): Promise<void> {
        switch (entity.type) {
            case 'POLYANET':
                await this.apiClient.createPolyanet(entity);
                break;
            case 'SOLOON':
                await this.apiClient.createSoloon(entity);
                break;
            case 'COMETH':
                await this.apiClient.createCometh(entity);
                break;
            default:
                Logger.warning(`Unknowm entity type: ${(entity as any).type}`);
        }
    }

    /**
     * Build the entire Onyzeverse by creatintg all entities
     */
    async build(): Promise<void> {
        try {
            Logger.info('🚀 Starting OnyzeVerse build process...\n');

            // Step 1: Fetch the goal map
            const goalMap = await this.apiClient.fetchGoalMap();

            // Step 2: Parse the goal map into entities
            const entities = this.parser.parse(goalMap);

            if (entities.length === 0) {
                Logger.warning('No entities to create. Goal map might be empty.');
                return;
            }

            // Step 3: Create all entities
            Logger.info(`\n📦 Creating ${entities.length} celestial entities...\n`);

            for (let i = 0; i < entities.length; i++) {
                const entity = entities[i];

                try {
                    await this.createEntity(entity);
                    Logger.progress(i + 1, entities.length, `Processing entities...`);
                } catch (error) {
                    Logger.error(`Failed to create entity at (${entity.row}, ${entity.column}): ${error}`);
                    // Continue with the next entity instead of failing completely
                }
            }

            Logger.success('\n\n🎉 OnyzeVerse build completed successfully!');
            Logger.info('Visit https://onyzeverse.vercel.app/ to validate your universe.\n');
        } catch (error) {
            Logger.error(`\n❌ Build process failed: ${error}`);
            throw error;
        }
    }

    /**
     * Clear the entire current map (useful for testing)
     */
    async clear(): Promise<void> {
        try {
            Logger.info('🧹 Starting OnyzeVerse clear process...\n');

            const goalMap = await this.apiClient.fetchGoalMap();
            const entities = this.parser.parse(goalMap);

            Logger.info(`\n🗑️  Deleting ${entities.length} celestial entities...\n`);

            for (let i = 0; i < entities.length; i++) {
                const entity = entities[i];

                try {
                    switch (entity.type) {
                        case 'POLYANET':
                            await this.apiClient.deletePolyanet(entity);
                            break;
                        case 'SOLOON':
                            await this.apiClient.deleteSoloon(entity);
                            break;
                        case 'COMETH':
                            await this.apiClient.deleteCometh(entity);
                            break;
                    }
                    Logger.progress(i + 1, entities.length, `Deleting entities...`);
                } catch (error) {
                    Logger.warning(`Failed to delete entity at (${entity.row}, ${entity.column})`);
                }
            }

            Logger.success('\n\n✨ OnyzeVerse cleared successfully!\n');

        } catch (error) {
           Logger.error(`\n❌ Clear process failed: ${error}`); 
           throw error;
        }
    }
}