export interface CacheNode {
  key: string;
  value: string;
  ttl_remaining: number | null;
}

export interface CacheState {
  policy: string;
  capacity: number;
  size: number;
  hits: number;
  misses: number;
  evictions: number;
  order: CacheNode[];
}

export interface CacheStats {
  hits: number;
  misses: number;
  evictions: number;
  size: number;
  capacity: number;
  hit_ratio: number;
}

export interface PutCacheRequest {
  key: string;
  value: string;
  ttl?: number;
}

export interface GetCacheResponse {
  key: string;
  value: string;
}

export interface TerminalLog {
    id: number;
    time: string;
    operation: string;
    key: string;
    message: string;
}

export interface SelectedNode {
  key: string;
  value: string;
  ttl_remaining: number | null;
}