# VotacionesYa - 40M Voter System

High-scale voting system using a decoupled architecture for maximum throughput and real-time static results.

## Prerequisites
- Node.js (v20+)
- Docker & Docker Compose
- npm (workspaces)

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Run the Infrastructure & Services:**
   ```bash
   docker-compose up --build
   ```

3. **Access the Applications:**
   - **Frontend:** http://localhost:8080
   - **Ingestion API:** http://localhost:3001/vote (POST)
   - **LocalStack Dashboard:** http://localhost:4566/_localstack/health

## Architecture Summary
- **Ingestion Service:** Fastify + SQS. Validates and queues votes in < 50ms.
- **Worker Service:** SQS Consumer + Postgres (Persistence) + Redis (Real-time Counters).
- **Aggregator Service:** Periodically generates `results.json` from Redis and pushes to S3.
- **Frontend:** React + Vite. Pulls `results.json` from S3 (JAMStack approach).

## Load Testing
We use **k6** for simulating high-volume traffic.

```bash
# Install k6 locally or use docker
k6 run load-test/k6-test.js
```

## Scaling for 40M Voters
- **Ingestion:** Can be horizontally scaled with a Load Balancer.
- **SQS:** Naturally handles massive spikes in traffic.
- **Redis:** Provides sub-millisecond aggregation for the frontend results.
- **S3:** Serving a static JSON ensures the frontend can handle millions of concurrent viewers without hitting the database.
