#!/bin/bash
# Chaos Test Scenario 1: Intermittent Database & Redis Failures

echo "Starting Chaos Test Scenario 1..."

# 1. Start the entire stack
docker-compose up -d

# 2. Wait for system to be ready
echo "Waiting for services to stabilize..."
sleep 15

# 3. Stop Redis for 10 seconds
echo "SHOCK: Stopping Redis..."
docker-compose stop redis
sleep 10
echo "RECOVERY: Starting Redis..."
docker-compose start redis

# 4. Stop Postgres for 15 seconds
echo "SHOCK: Stopping PostgreSQL..."
docker-compose stop postgres
sleep 15
echo "RECOVERY: Starting PostgreSQL..."
docker-compose start postgres

# 5. Simulate LocalStack (SQS) latency or downtime
echo "SHOCK: Stopping LocalStack..."
docker-compose stop localstack
sleep 10
echo "RECOVERY: Starting LocalStack..."
docker-compose start localstack

echo "Chaos Scenario 1 Complete. Check logs for service resilience."
