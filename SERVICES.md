# Service Documentation - VotacionesYa

This document describes the technical details, purpose, and creation process for each service in the VotacionesYa monorepo.

---

## 1. @votacionesya/types (Shared Package)
- **Purpose**: Provides a single source of truth for data structures used across the monorepo.
- **Tech Stack**: TypeScript, Zod.
- **Creation Details**:
    - Initialized with `npm init` and TypeScript.
    - **V8 Optimization**: Implemented the `VoteEvent` as a Class to ensure consistent **Hidden Classes**, allowing the V8 engine to optimize property access.
    - **Validation**: Exported `VoteSchema` (Zod) for runtime validation in the ingestion path.
    - **ESM**: Configured as a native ES Module to ensure compatibility with Vite (Frontend).

## 2. @votacionesya/ingestion-service (The Gatekeeper)
- **Purpose**: High-throughput entry point for voter centers to submit votes.
- **Tech Stack**: Fastify, AWS SDK (SQS), UUID.
- **Creation Details**:
    - **Fastify**: Chosen for its low overhead and built-in JSON schema support.
    - **Optimization - JSON Schema**: Implemented pre-compiled schemas (Ajv) for 2x faster serialization compared to standard JSON.
    - **Optimization - Batching**: Implemented an internal buffer that collects votes and flushes them to SQS using `SendMessageBatch` (10 votes per call), reducing network I/O.
    - **Resiliency**: Implemented a 1-second interval flush to prevent data stale-ness during low traffic.

## 3. @votacionesya/worker-service (The Processor)
- **Purpose**: Asynchronously processes votes from SQS, updating the database and real-time cache.
- **Tech Stack**: Node.js, Prisma (PostgreSQL), ioredis.
- **Creation Details**:
    - **Decoupled Persistence**: Implemented an "In-Memory Pipe" pattern.
    - **Real-time Path**: Updates **Redis** immediately using atomic increments (`HINCRBY`) and pipelining.
    - **Durable Path**: Collects votes into a 50-record buffer and flushes to **PostgreSQL** using `createMany` for high-performance bulk insertion.
    - **Resiliency**: Added `try/catch` wrappers around Redis updates so that a cache failure doesn't stop the durable database persistence.

## 4. @votacionesya/aggregator-service (The Publisher)
- **Purpose**: Snapshots real-time data from Redis and publishes a static file for the frontend.
- **Tech Stack**: Node.js, AWS SDK (S3), ioredis.
- **Creation Details**:
    - **JAMStack Strategy**: Designed to eliminate "Read" load from the primary database.
    - **Resilience**: Implemented a startup loop that waits for LocalStack and automatically creates the S3 bucket and applies **CORS policies** if they are missing.
    - **Logic**: Periodically (every 5s) aggregates global and regional totals from Redis into a single `results.json` and uploads it to S3.

## 5. @votacionesya/frontend (The Dashboard)
- **Purpose**: Real-time visualization of voting results for millions of users.
- **Tech Stack**: React 18, Vite, TypeScript.
- **Creation Details**:
    - **Architecture**: Follows a pure JAMStack pattern. It does not communicate with a backend API; it only fetches a static JSON from S3.
    - **Optimization**: Polls the S3 endpoint every 5s. This can be easily scaled using a CDN (CloudFront) in production.
    - **Simplicity**: Decoupled from the ingestion and processing logic, ensuring the UI remains fast even during massive voting spikes.

---

## 🛠 Architectural Decisions (Why?)

1. **Why SQS Batching?**
   - At 10,000 requests per second, calling AWS (even LocalStack) 10,000 times for individual messages is the #1 bottleneck. Batching by 10 reduces this to 1,000 calls, effectively 10x-ing our capacity on the same hardware.

2. **Why Table Partitioning?**
   - In PostgreSQL, an index for a 40M row table becomes very large. By partitioning by `region`, we keep the indices for each region small enough to fit in memory (RAM), ensuring sub-millisecond query performance.

3. **Why Redis + Postgres?**
   - Postgres is for **Durability** (legal record of every vote).
   - Redis is for **Speed** (instant counters for 40M people).
   - The Aggregator uses Redis because it's significantly faster than running `COUNT(*)` or `SUM()` on a 40M-row Postgres table every 5 seconds.

4. **Why JSON Schemas over Zod in Ingestion?**
   - While Zod is great for DX, Fastify's built-in JSON Schema compiler generates highly optimized JS code for validation and serialization, which is critical for the "Gatekeeper" service.
