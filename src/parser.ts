import {
    CelestialEntity,
    SoloonColor,
    ComethDirection,
    GoalMap
} from './types';
import { Logger } from './utils';
import config from './config';

/**
 * Parser to convert goal map representation into entity objects
 */
export class GoalMapParser {
    /**
     * Parse a cell string to extract entity type and attributes
     */
    private parseCell(cell: string | null, row: number, column: number): CelestialEntity | null {
        // Handle null or empty cells
        if (!cell || cell === 'SPACE') {
            return null;
        }

        const trimmedCell = cell.trim();

        // POLYanet
        if (trimmedCell === 'POLYANET') {
            return {
                type: 'POLYANET',
                userId: config.userId,
                row,
                column,
            };
        }

        // SOLOON (with color prefix: BLUE_SOLOON, RED_SOLOON, etc.)
        if (trimmedCell.endsWith('_SOLOON') || trimmedCell === 'SOLOON') {
            let color: SoloonColor = 'white'; // default

            if (trimmedCell.startsWith('BLUE')) {
                color = 'blue';
            } else if (trimmedCell.startsWith('RED')) {
                color = 'red';
            } else if (trimmedCell.startsWith('PURPLE')) {
                color = 'purple';
            } else if (trimmedCell.startsWith('WHITE')) {
                color = 'white';
            }

            return {
                type: 'SOLOON',
                userId: config.userId,
                row,
                column,
                color
            };
        }

        // comETH (with direction prefix: UP_COMETH, DOWN_COMETH, etc.)
        if (trimmedCell.endsWith('_COMETH') || trimmedCell === 'COMETH') {
            let direction: ComethDirection = 'up'; // default

            if (trimmedCell.startsWith('UP')) {
                direction = 'up';
            } else if (trimmedCell.startsWith('DOWN')) {
                direction = 'down';
            } else if (trimmedCell.startsWith('LEFT')) {
                direction = 'left';
            } else if (trimmedCell.startsWith('RIGHT')) {
                direction = 'right';
            }

            return {
                type: 'COMETH',
                userId: config.userId,
                row,
                column,
                direction,
            };
        }

        Logger.warning(`Unknown cell type at (${row}, ${column}): "${trimmedCell}"`);
        return null;
    }

    /**
     * Parse the entire goal map into a list of entities
     */
    parse(goalMap: GoalMap): CelestialEntity[] {
        const entities: CelestialEntity[] = [];
        const grid = goalMap.goal;

        Logger.info(`Parsing goal map (${grid.length}x${grid[0]?.length || 0})...`);

        for (let row = 0; row < grid.length; row++) {
            for (let column = 0; column < grid[row].length; column++) {
                const cell = grid[row][column];
                const entity = this.parseCell(cell, row, column);

                if (entity) {
                    entities.push(entity);
                }
            }
        }

        Logger.success(`Parse ${entities.length} entities from goal map`);

        // Log statistics
        const stats = this.getStatistics(entities);
        Logger.info(`Statistics: ${stats.polyanets} POLYanets, ${stats.soloons} SOLoons, ${stats.comeths} comETHs`);

        return entities;
    }

    /**
     * Get statistics about parsed entities
     */
    private getStatistics(entities: CelestialEntity[]): {
        polyanets: number;
        soloons: number;
        comeths: number;
    } {
        return {
            polyanets: entities.filter(e => e.type === 'POLYANET').length,
            soloons: entities.filter(e => e.type === 'SOLOON').length,
            comeths: entities.filter(e => e.type === 'COMETH').length,
        };
    }
}