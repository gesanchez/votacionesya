import { VoteRepository } from "./vote.repository";
import { VotingResultEvent } from "@votacionesya/types";
import { type PrismaClient } from "@prisma/client";

export class VotePrismaRepository implements VoteRepository {
  private db: PrismaClient;
  constructor(client: PrismaClient) {
    this.db = client;
  }

  private saveTrasmissionReport(votes: VotingResultEvent[]) {
    const operations = votes.map((vote) =>
      this.db.transmissionReport.create({
        data: {
          hashSignature: vote.hashSignature,
          votingMachine: {
            connect: {
              id: vote.machineId,
            },
          },
          election: {
            connect: {
              id: vote.electionId,
            },
          },
          totalVoters: vote.totalVoters,
          blankVotes: vote.blankVotes,
          nullVotes: vote.nullVotes,
          candidateVotes: {
            create: vote.votes.map((vote2) => ({
              candidate: {
                connect: {
                  id: vote2.candidateId,
                },
              },
              votes: vote2.votes,
            })),
          },
        },
      }),
    );
    return operations;
  }

  async saveVoteResult(votes: VotingResultEvent[]): Promise<void> {
    const operations = votes.flatMap((vote) =>
      vote.votes.map((vote2) =>
        this.db.votingResult.create({
          data: {
            votingMachine: {
              connect: {
                id: vote.machineId,
              },
            },
            election: {
              connect: {
                id: vote.electionId,
              },
            },
            candidate: {
              connect: {
                id: vote2.candidateId,
              },
            },
            totalVotes: vote2.votes,
          },
        }),
      ),
    );

    const reportOperations = this.saveTrasmissionReport(votes);
    const allPromises = [...operations, ...reportOperations];
    await this.db.$transaction(allPromises);
  }
}
