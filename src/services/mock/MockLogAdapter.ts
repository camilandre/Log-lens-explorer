import type { ILogService,LogLevel,LogEntry } from "../../types";

export class MockLogAdapter implements ILogService {
  private intervalId: ReturnType<typeof setInterval> | null = null;
  
  private static readonly SERVICES = ['auth-svc', 'payment-api', 'db-proxy', 'cache-layer'];
  private static readonly MESSAGES = ['Connection established', 'Query execution time high', 'User authenticated', 'Failed to reach node'];
  private static readonly LOG_LEVELS: LogLevel[] = ['info', 'info', 'info', 'warn', 'error'];
  
  startStreaming(callback: (log: LogEntry) => void) {
    this.intervalId = setInterval(() => {
      const newLog: LogEntry = {
        id: this.generateId(),
        timestamp: new Date().toISOString(),
        level: this.pickRandom(MockLogAdapter.LOG_LEVELS),
        service: this.pickRandom(MockLogAdapter.SERVICES),
        message: this.pickRandom(MockLogAdapter.MESSAGES),
        metadata: {
          traceId: this.generateId(),
          latency: `${Math.floor(Math.random() * 500)}ms`,
          attempt: Math.floor(Math.random() * 3)
        }
      };
      callback(newLog);
    }, 1500);
  }

  stopStreaming() {
    if (this.intervalId) clearInterval(this.intervalId);
    this.intervalId = null;
  }

  private pickRandom<T>(array: readonly T[]): T {
    return array[Math.floor(Math.random() * array.length)];
  }

  private generateId(): string {
    return `${Date.now()}-${crypto.randomUUID()}`;
  }
}