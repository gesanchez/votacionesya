-- Manual Migration for PostgreSQL Table Partitioning

-- 1. Create the partitioned table
CREATE TABLE IF NOT EXISTS "Vote_new" (
    "id" TEXT NOT NULL,
    "voterId" TEXT NOT NULL,
    "candidateId" TEXT NOT NULL,
    "region" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Vote_pkey_new" PRIMARY KEY ("id", "region")
) PARTITION BY LIST ("region");

-- 2. Create partitions for expected regions
CREATE TABLE "Vote_North" PARTITION OF "Vote_new" FOR VALUES IN ('North');
CREATE TABLE "Vote_South" PARTITION OF "Vote_new" FOR VALUES IN ('South');
CREATE TABLE "Vote_East" PARTITION OF "Vote_new" FOR VALUES IN ('East');
CREATE TABLE "Vote_West" PARTITION OF "Vote_new" FOR VALUES IN ('West');
CREATE TABLE "Vote_Default" PARTITION OF "Vote_new" DEFAULT;

-- 3. Create indices on the partitioned table (will be inherited)
CREATE INDEX "Vote_candidateId_idx" ON "Vote_new" ("candidateId");
CREATE INDEX "Vote_region_idx" ON "Vote_new" ("region");

-- 4. Swap tables if needed (Careful with existing data)
-- DROP TABLE "Vote";
-- ALTER TABLE "Vote_new" RENAME TO "Vote";
