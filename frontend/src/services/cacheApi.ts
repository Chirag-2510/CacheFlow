import axios from "axios";
import type{
  CacheState,
  CacheStats,
  PutCacheRequest,
  GetCacheResponse,
} from "../types/cache";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// GET /cache/state
export async function getCacheState(): Promise<CacheState> {
  const response = await api.get("/cache/state");
  return response.data;
}

// GET /cache/stats
export async function getCacheStats(): Promise<CacheStats> {
  const response = await api.get("/cache/stats");
  return response.data;
}

// GET /cache
export async function getAllCache() {
  const response = await api.get("/cache");
  return response.data;
}

// GET /cache/{key}
export async function getCache(key: string): Promise<GetCacheResponse> {
  const response = await api.get(`/cache/${key}`);
  return response.data;
}

// POST /cache
export async function putCache(data: PutCacheRequest) {
  const response = await api.post("/cache", data);
  return response.data;
}

// DELETE /cache/{key}
export async function deleteCache(key: string) {
  const response = await api.delete(`/cache/${key}`);
  return response.data;
}