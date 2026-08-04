from contextlib import asynccontextmanager
import threading
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from cache.cache_manager import CacheManager

# Create Cache Manager

cache_manager = CacheManager(3)

# Run when FastAPI starts

@asynccontextmanager

async def lifespan(app: FastAPI):

    cleanup_thread = threading.Thread(

        target=cache_manager.cleanup_worker,

        daemon=True

    )

    cleanup_thread.start()

    yield

app = FastAPI(lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class CacheItem(BaseModel):

    key: str

    value: str

    ttl: Optional[int] = None

@app.get("/")

def home():

    return {

        "message": "Welcome to CacheFlow!"

    }

@app.get("/cache")

def get_cache():

    return cache_manager.get_all()

@app.post("/cache")

def add_to_cache(item: CacheItem):

    cache_manager.put(

        item.key,

        item.value,

        item.ttl

    )

    return {

        "message": "Data stored successfully."

    }

@app.get("/cache/state")

def cache_state():

    return cache_manager.get_cache_state()

@app.get("/cache/stats")

def stats():

    return cache_manager.get_stats()

@app.get("/cache/{key}")

def get_item(key: str):

    value = cache_manager.get(key)

    if value is None:

        raise HTTPException(

            status_code=404,

            detail="Key not found"

        )

    return {

        "key": key,

        "value": value

    }

@app.delete("/cache/{key}")

def delete_item(key: str):

    if not cache_manager.exists(key):

        raise HTTPException(

            status_code=404,

            detail="Key not found"

        )

    cache_manager.delete(key)

    return {

        "message": "Key deleted successfully."

    }