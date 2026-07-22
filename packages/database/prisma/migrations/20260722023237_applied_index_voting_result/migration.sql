/*
  Warnings:

  - A unique constraint covering the columns `[electionId,machineId,candidateId]` on the table `VotingResult` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "VotingResult_electionId_machineId_candidateId_key" ON "VotingResult"("electionId", "machineId", "candidateId");
