# CacheFlow

A production-minded in-memory cache with a Python/FastAPI service and a TypeScript dashboard for monitoring cache performance.

## What it demonstrates

- Key/value caching with optional time-to-live (TTL)
- Background cleanup of expired entries
- REST endpoints for cache operations, state, and statistics
- A separate React + TypeScript dashboard for observing cache behavior
- CORS configuration for local frontend development

## Project structure

    frontend/  React + TypeScript + Vite dashboard
    backend/   FastAPI service and cache manager

## Run locally

### 1. Start the backend

    cd backend
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    python -m pip install fastapi uvicorn pydantic
    uvicorn main:app --reload

The API runs at http://127.0.0.1:8000. Interactive API documentation is available at http://127.0.0.1:8000/docs.

### 2. Start the frontend

In a second terminal:

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173 in your browser.

## API examples

Store a value with a 60-second TTL:

    curl -X POST http://127.0.0.1:8000/cache \
      -H "Content-Type: application/json" \
      -d '{"key":"user:1","value":"Chirag","ttl":60}'

Read cache statistics:

    curl http://127.0.0.1:8000/cache/stats

Read a cached value:

    curl http://127.0.0.1:8000/cache/user:1

## Tech stack

- Python, FastAPI, Pydantic
- React, TypeScript, Vite
- Tailwind CSS and Axios

## License

MIT
