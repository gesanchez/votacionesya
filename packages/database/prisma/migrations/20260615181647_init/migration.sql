-- CreateTable
CREATE TABLE "Election" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "date" TIMESTAMP(3) NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "Election_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingMachine" (
    "id" TEXT NOT NULL,
    "fingerprint" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "tableId" TEXT NOT NULL,

    CONSTRAINT "VotingMachine_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingTable" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "votingCenterId" TEXT NOT NULL,

    CONSTRAINT "VotingTable_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingCenter" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "municipalityId" TEXT NOT NULL,

    CONSTRAINT "VotingCenter_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingMunicipality" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "votingStateId" TEXT NOT NULL,

    CONSTRAINT "VotingMunicipality_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingState" (
    "id" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "VotingState_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "VotingResult" (
    "id" TEXT NOT NULL,
    "timestamp" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalVotes" INTEGER NOT NULL,
    "candidateId" TEXT,
    "machineId" TEXT NOT NULL,
    "electionId" TEXT NOT NULL,

    CONSTRAINT "VotingResult_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TransmissionReport" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalVoters" INTEGER NOT NULL,
    "blankVotes" INTEGER NOT NULL DEFAULT 0,
    "nullVotes" INTEGER NOT NULL DEFAULT 0,
    "hashSignature" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "machineId" TEXT NOT NULL,
    "electionId" TEXT NOT NULL,

    CONSTRAINT "TransmissionReport_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CandidateVote" (
    "id" TEXT NOT NULL,
    "votes" INTEGER NOT NULL,
    "transmissionId" TEXT NOT NULL,
    "candidateId" TEXT NOT NULL,

    CONSTRAINT "CandidateVote_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Candidate" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "party" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Candidate_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CandidateToElection" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL
);

-- CreateIndex
CREATE UNIQUE INDEX "VotingMachine_fingerprint_key" ON "VotingMachine"("fingerprint");

-- CreateIndex
CREATE UNIQUE INDEX "VotingMachine_tableId_key" ON "VotingMachine"("tableId");

-- CreateIndex
CREATE UNIQUE INDEX "VotingCenter_description_key" ON "VotingCenter"("description");

-- CreateIndex
CREATE UNIQUE INDEX "VotingMunicipality_description_key" ON "VotingMunicipality"("description");

-- CreateIndex
CREATE UNIQUE INDEX "VotingState_description_key" ON "VotingState"("description");

-- CreateIndex
CREATE UNIQUE INDEX "TransmissionReport_machineId_electionId_key" ON "TransmissionReport"("machineId", "electionId");

-- CreateIndex
CREATE UNIQUE INDEX "_CandidateToElection_AB_unique" ON "_CandidateToElection"("A", "B");

-- CreateIndex
CREATE INDEX "_CandidateToElection_B_index" ON "_CandidateToElection"("B");

-- AddForeignKey
ALTER TABLE "VotingMachine" ADD CONSTRAINT "VotingMachine_tableId_fkey" FOREIGN KEY ("tableId") REFERENCES "VotingTable"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingTable" ADD CONSTRAINT "VotingTable_votingCenterId_fkey" FOREIGN KEY ("votingCenterId") REFERENCES "VotingCenter"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingCenter" ADD CONSTRAINT "VotingCenter_municipalityId_fkey" FOREIGN KEY ("municipalityId") REFERENCES "VotingMunicipality"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingMunicipality" ADD CONSTRAINT "VotingMunicipality_votingStateId_fkey" FOREIGN KEY ("votingStateId") REFERENCES "VotingState"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingResult" ADD CONSTRAINT "VotingResult_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "Candidate"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingResult" ADD CONSTRAINT "VotingResult_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "VotingMachine"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "VotingResult" ADD CONSTRAINT "VotingResult_electionId_fkey" FOREIGN KEY ("electionId") REFERENCES "Election"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransmissionReport" ADD CONSTRAINT "TransmissionReport_machineId_fkey" FOREIGN KEY ("machineId") REFERENCES "VotingMachine"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TransmissionReport" ADD CONSTRAINT "TransmissionReport_electionId_fkey" FOREIGN KEY ("electionId") REFERENCES "Election"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CandidateVote" ADD CONSTRAINT "CandidateVote_transmissionId_fkey" FOREIGN KEY ("transmissionId") REFERENCES "TransmissionReport"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CandidateVote" ADD CONSTRAINT "CandidateVote_candidateId_fkey" FOREIGN KEY ("candidateId") REFERENCES "Candidate"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CandidateToElection" ADD CONSTRAINT "_CandidateToElection_A_fkey" FOREIGN KEY ("A") REFERENCES "Candidate"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CandidateToElection" ADD CONSTRAINT "_CandidateToElection_B_fkey" FOREIGN KEY ("B") REFERENCES "Election"("id") ON DELETE CASCADE ON UPDATE CASCADE;
