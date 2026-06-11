# Chaos Testing Guide - VotacionesYa

This document explains how to perform Chaos Testing on the VotacionesYa system to verify its resilience under infrastructure failure.

## Objectives
- Verify that **Ingestion** continues to accept votes even if the Database or Redis is down.
- Verify that **SQS Dead Letter Queues** capture persistent failures.
- Verify that the **Worker Service** recovers and flushes buffered data once dependencies (Postgres/Redis) are back online.
- Ensure no data loss occurs during intermittent service outages.

## Scenarios Simulated
The `chaos-test/scenario-1.sh` script simulates the following:
1. **Redis Outage (10s):** Tests if the Worker continues to process votes for DB persistence while the real-time cache is unavailable.
2. **PostgreSQL Outage (15s):** Tests the Worker's internal buffering and SQS retry logic.
3. **LocalStack/SQS Outage (10s):** Tests the Ingestion Service's error handling when the message broker is unreachable.

## Prerequisites
- Docker & Docker Compose
- [k6](https://k6.io/) installed locally for load generation.

## Execution Procedure

### 1. Start the Environment
Ensure the entire stack is running cleanly:
```bash
docker-compose up -d --build
```

### 2. Start the Load Generator
In a dedicated terminal, start the k6 load test to provide a constant stream of traffic:
```bash
k6 run load-test/k6-test.js
```

### 3. Run the Chaos Scenario
In a separate terminal, execute the chaos script:
```bash
./chaos-test/scenario-1.sh
```

### 4. Monitor Resilience
Open a third terminal to watch the logs and observe the recovery:
```bash
# Watch Worker Service recovery
docker-compose logs -f worker-service

# Watch Ingestion Service error handling
docker-compose logs -f ingestion-service
```

## Expected Recovery Behavior

| Failure | System Behavior | Recovery Action |
|---------|-----------------|-----------------|
| **Redis Down** | Worker logs "Redis update failed" but continues. | Dashboard results freeze; they resume once Redis is back. |
| **Postgres Down** | Worker buffer fills up; SQS messages remain "in-flight". | Once Postgres is up, the Worker flushes all accumulated votes in bulk. |
| **SQS Down** | Ingestion Service returns `500 Failed to process vote`. | System resumes normal operation immediately upon SQS availability. |

## Verification of Data Integrity
After the chaos test is complete and the system has recovered:
1. Check the **Frontend Dashboard** (http://localhost:8080) to ensure totals reflect the successfully processed votes.
2. Check the **Database** to ensure all buffered votes were eventually persisted.
3. Check the **SQS Dead Letter Queue** to see if any "poison messages" were moved there:
   ```bash
   awslocal sqs get-queue-attributes --queue-url http://localhost:4566/000000000000/votes-dlq --attribute-names ApproximateNumberOfMessages
   ```
