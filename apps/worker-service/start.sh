#!/bin/sh
set -e

echo "Waiting for database to be ready..."
# Wait for postgres to be ready
until npx prisma db push --accept-data-loss; do
  echo "Database is not ready yet... retrying in 2 seconds"
  sleep 2
done

echo "Database is ready and schema pushed!"

# Optional: Run partitioning script if needed
# (For local dev/test, db push is enough for basic functionality)

echo "Starting Worker Service..."
exec node dist/index.js
