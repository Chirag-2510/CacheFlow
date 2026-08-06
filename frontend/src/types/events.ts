export type CacheOperation = "PUT" | "GET" | "DELETE";

export interface CacheEvent {
  id: number;
  operation: CacheOperation;
  key: string;
  timestamp: number;
}