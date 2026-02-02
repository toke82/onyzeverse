import axios, { AxiosInstance, AxiosError, formToJSON } from "axios";
import config from './config';
import {
    GoalMap,
    PolyanetEntity,
    SoloonEntity,
    ComethEntity,
    Position
} from './types';
import { Logger, delay, withRetry } from './utils';

/**
 * API Client for interacting with the OnyzeVerse API
 */
export class OnyzeVerseApiClient {
    private axiosInstance: AxiosInstance;
    private lastRequestTime: number = 0;

    constructor() {
        this.axiosInstance = axios.create({
            baseURL: config.apiBaseUrl,
            headers: {
                'Content-Type': 'application/json',
            },
            timeout: 10000,
        });
    }

    /**
     * Rate Limit: ensures minimum delay between request
     */
    private async rateLimit(): Promise<void> {
        const now = Date.now();
        const timeSinceLastTime = now - this.lastRequestTime;

        if (timeSinceLastTime < config.rateLimitDelayMs) {
            const waitTime = config.rateLimitDelayMs - timeSinceLastTime;
            await delay(waitTime);
        }

        this.lastRequestTime = Date.now();
    }

    /**
     * Handle API errors with detailed logging
     */
    private handleError(error: unknown, operation: string): never {
        if (axios.isAxiosError(error)) {
            const axiosError = error as AxiosError;
            const status = axiosError.response?.status;
            const data = axiosError.response?.data;

            Logger.error(`${operation} falied: ${status} - ${JSON.stringify(data)}`);
            throw new Error(`API Error: ${status} - ${JSON.stringify(data)}`);
        }

        Logger.error(`${operation} failed: ${error}`);
        throw error;
    }

    /**
     * Fetch the goal map from the API
     */
    async fetchGoalMap(): Promise<GoalMap> {
        try {
            Logger.info('Fetching goal map from API...');

            const response = await this.axiosInstance.get<GoalMap>(
                `/map/${config.userId}/goal`
            );

            Logger.success('Goal map fetched successfully');
            return response.data;
        } catch (error) {
            this.handleError(error, 'Fetch goal map');
        }
    }

    /**
     * Create a POLYanet at the specified position
     */
    async createPolyanet(position: Position): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: position.row,
            column: position.column,
        };


        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.post('/polyanets', payload);
                },

                config.maxRetries,
                config.retryDelayMs,
                `Create POLYanet at (${position.row}, ${position.column})`
            );

            Logger.debug(`Create POLYanet at (${position.row}, ${position.column})`);            
        } catch (error) {
            this.handleError(error, `Create POLYanet at (${position.row}, ${position.column})`);
        }
    }

    /**
     * Create a SOLoon with the color at the specified position
     */
    async createSoloon(entity: SoloonEntity): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: entity.row,
            column: entity.column,
            color: entity.color
        };

        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.post('/soloons', payload);
                },
                config.maxRetries,
                config.retryDelayMs,
                `Create ${entity.color} SOLoon at (${entity.row}, ${entity.column})`
            );

            Logger.debug(`Created ${entity.color} SOLoon at (${entity.row}, ${entity.column})`);
        } catch (error) {
            this.handleError(error, `Created SOLoon at (${entity.row}, ${entity.column})`);
        }
    }

    /**
     * Create a comETH direction at the specified position
     */
    async createCometh(entity: ComethEntity): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: entity.row,
            column: entity.column,
            direction: entity.direction,
        };

        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.post('/comeths', payload);
                },
                config.maxRetries,
                config.retryDelayMs,
                `Create ${entity.direction} comETH at (${entity.row}, ${entity.column})`
            );

            Logger.debug(`Created ${entity.direction} comETH at (${entity.row}, ${entity.column})`);
        } catch (error) {
            this.handleError(error, `Created comETH at (${entity.row}, ${entity.column})`);
        }
    }

    /**
     * Delete a POLYanet at the specified position
     */
    async deletePolyanet(position: Position): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: position.row,
            column: position.column,
        };

        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.delete('/polyanets', { data: payload });
                },
                config.maxRetries,
                config.retryDelayMs,
                `Delete POLYanet at (${position.row}, ${position.column})`
            );

            Logger.debug(`Delete POLYanet at (${position.row}, ${position.column})`);
        } catch (error) {
            Logger.warning(`Failed to delete POLYanet at (${position.row}, ${position.column}): ${error}`);
        }
    }

    /**
     * Delete a SOLoon at the specified position
     */
    async deleteSoloon(position: Position): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: position.row,
            column: position.column,
        };

        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.delete('/soloons', { data: payload });
                },
                config.maxRetries,
                config.retryDelayMs,
                `Delete SOLoon at (${position.row}, ${position.column})`
            );

            Logger.debug(`Delete SOLoon at (${position.row}, ${position.column})`);
        } catch (error) {
            Logger.warning(`Failed to delete SOLoon at (${position.row}, ${position.column}): ${error}`);
        }
    }

    /**
     * Delete a comETH at the specified position
     */
    async deleteCometh(position: Position): Promise<void> {
        await this.rateLimit();

        const payload = {
            userId: config.userId,
            row: position.row,
            column: position.column,
        };

        try {
            await withRetry(
                async () => {
                    await this.axiosInstance.delete('/comeths', { data: payload });
                },
                config.maxRetries,
                config.retryDelayMs,
                `Delete comETH at (${position.row}, ${position.column})`
            );

            Logger.debug(`Delete comETH at (${position.row}, ${position.column})`);
        } catch (error) {
            Logger.warning(`Failed to delete comETH at (${position.row}, ${position.column}): ${error}`);
        }
    }
}
