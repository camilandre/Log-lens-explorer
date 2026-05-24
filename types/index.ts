// src/types/index.ts

export type LogLevel = 'info' | 'warn' | 'error' | 'debug';

export interface LogEntry {
  id: string;
  timestamp: string;    
  level: LogLevel;
  service: string;
  message: string;
  metadata?: Record<string, unknown>;
}

export interface ILogService {
  startStreaming(callback: (log: LogEntry) => void): void;
  stopStreaming(): void;
}