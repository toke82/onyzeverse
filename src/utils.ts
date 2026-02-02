/**
 * Utility functions for the OnyzeVerse builder
 */

export class Logger {
    private static colors = {
        reset: '\x1b[0m',
        bright: '\x1b[1m',
        green: '\x1b[32m',
        yellow: '\x1b[33m',
        red: '\x1b[31m',
        cyan: '\x1b[36m',
        gray: '\x1b[90m',
    };

    static info(message: string): void {
        console.log(`${this.colors.cyan}ℹ ${message}${this.colors.reset}`);
    }

    static success(message: string): void {
        console.log(`${this.colors.green}✓ ${message}${this.colors.reset}`);
    }

    static warning(message: string): void {
        console.log(`${this.colors.yellow}⚠ ${message}${this.colors.reset}`);
    }

    static error(message: string): void {
        console.log(`${this.colors.red}✗ ${message}${this.colors.reset}`);
    }

    static debug(message: string): void {
        console.log(`${this.colors.gray}→ ${message}${this.colors.reset}`);
    }
    
    static progress(current: number, total: number, message: string): void {
        const percentage = Math.round((current / total) * 100);
        const bar = '█'.repeat(Math.floor(percentage / 2)) + '░'.repeat(50 - Math.floor(percentage / 2));
        process.stdout.write(`\r${this.colors.bright}[${bar}] ${percentage}%${this.colors.reset} - ${message}`);
        if (current === total) {
            console.log();
        }
    }    
}

export const delay = (ms: number): Promise<void> => {
    return new Promise((resolve) => setTimeout(resolve, ms));
};

export const withRetry = async <T>(
    fn: () => Promise<T>,
    maxRetries: number,
    retryDelay: number,
    operation: string
): Promise<T> => {
    let lastError: Error | null = null;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error as Error;
            if (attempt < maxRetries) {
                Logger.warning(`${operation} failed (attempt ${attempt}/${maxRetries}). Retrying in ${retryDelay}ms...`);
                await delay(retryDelay);
            }
        }
    }

    throw lastError;
};
