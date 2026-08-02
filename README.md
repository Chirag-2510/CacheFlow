# CacheFlow

**CacheFlow** is a Redis-inspired in-memory caching engine built from scratch using **Python** and **FastAPI**.

The project explores how modern caching systems achieve high performance by combining efficient data structures, cache eviction algorithms, expiration policies, and concurrent backend programming. Rather than being a simple implementation of an LRU cache, CacheFlow is designed as a systems engineering project that incrementally evolves toward a production-inspired cache server.

---

## Why CacheFlow?

Modern applications frequently access the same data multiple times. Querying a database or external API for every request increases latency and wastes resources.

CacheFlow solves this problem by storing frequently accessed data in memory, allowing applications to retrieve values in constant time while automatically managing cache size and data expiration.

This project was built to understand the engineering principles behind systems such as Redis, including:

- Efficient data structures
- Cache eviction strategies
- Time-based expiration
- Concurrent programming
- REST API design
- System architecture

---

## Features

### Implemented

- HashMap-based storage
- Doubly Linked List for LRU ordering
- Least Recently Used (LRU) eviction
- Time-To-Live (TTL) expiration
- Automatic cleanup of expired keys
- Cache statistics
- REST API using FastAPI
- Thread-safe cache operations

### Planned

- Background expiration worker
- Multiple eviction policies (LFU, FIFO)
- WebSocket support
- React visualization dashboard
- Distributed cache architecture
- Performance benchmarking

---

## Architecture

```text
                    FastAPI

               REST API Endpoints

                       │

                 CacheManager

          ┌────────────┴────────────┐

       HashMap            Doubly Linked List

     O(1) Lookup          LRU Ordering

          └────────────┬────────────┘

                 TTL Management
```

### Design

CacheFlow combines two data structures:

- **HashMap** provides constant-time lookup.
- **Doubly Linked List** maintains the order of recently used entries.

This hybrid architecture guarantees efficient cache operations while supporting LRU eviction.

---

## Time Complexity

| Operation | Complexity |
|-----------|-----------:|
| GET | O(1) |
| PUT | O(1) |
| DELETE | O(1) |
| Lookup | O(1) |
| Move to MRU | O(1) |
| LRU Eviction | O(1) |

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/cache` | Insert or update a key |
| GET | `/cache` | Retrieve all active keys |
| GET | `/cache/{key}` | Retrieve a specific key |
| DELETE | `/cache/{key}` | Delete a key |
| GET | `/cache/state` | Visualize cache order |
| GET | `/stats` | Cache statistics |

---

## Project Structure

```text
CacheFlow/
│
├── README.md
├── .gitignore
│
└── backend/
    │
    ├── main.py
    │
    └── cache/
        ├── __init__.py
        ├── cache_manager.py
        └── node.py
```

---

## Running Locally

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/CacheFlow.git
```

Move into the backend directory:

```bash
cd CacheFlow/backend
```

Create a virtual environment:

```bash
python3 -m venv venv
```

Activate it:

macOS/Linux

```bash
source venv/bin/activate
```

Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the server:

```bash
uvicorn main:app --reload
```

Open the API documentation:

```
http://127.0.0.1:8000/docs
```

---

## Development Roadmap

### Version 0.1

- [x] HashMap
- [x] Doubly Linked List
- [x] LRU Cache
- [x] TTL Expiration
- [x] Cache Statistics
- [x] REST API

### Version 0.2

- [ ] Background cleanup worker
- [ ] Improved concurrency
- [ ] Thread safety refinements

### Version 0.3

- [ ] FIFO policy
- [ ] LFU policy
- [ ] WebSocket support

### Version 0.4

- [ ] React dashboard
- [ ] Real-time cache visualization
- [ ] Interactive analytics

### Version 1.0

- [ ] Distributed cache architecture
- [ ] Multi-node synchronization
- [ ] Performance benchmarking
- [ ] Production deployment

---

## Learning Objectives

This project explores practical backend engineering concepts including:

- Hash tables
- Doubly linked lists
- LRU cache implementation
- Time complexity optimization
- Concurrent programming
- Thread synchronization
- REST API development
- System design fundamentals

---

## Contributing

CacheFlow is currently under active development. Suggestions, discussions, and pull requests are welcome.

---

## License

This project is released under the MIT License.