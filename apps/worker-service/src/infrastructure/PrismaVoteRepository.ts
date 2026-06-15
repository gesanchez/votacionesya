import { PrismaClient, TransmissionReport } from "@prisma/client";
import { VotingResultEvent } from "@votacionesya/types";
import { VoteRepository } from "../domain/Interfaces";

export class PrismaVoteRepository implements VoteRepository {
  private prisma = new PrismaClient();

  private saveTrasmissionReport(votes: VotingResultEvent[]) {
    const operations = votes.map((vote) =>
      this.prisma.transmissionReport.create({
        data: {
          hashSignature: "asd",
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
        this.prisma.votingResult.create({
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

// 2. Diagnóstico: Imprime en consola el tipo de lo que hay dentro
console.log('--- DIAGNÓSTICO DE PROMESAS ---');
console.log('¿Es operations un Array?:', Array.isArray(operations));
console.log('Primer elemento de operations:', operations[0]);

console.log('¿Es reportOperations un Array?:', Array.isArray(reportOperations));
console.log('Primer elemento de reportOperations:', reportOperations[0]);
console.log('--------------------------------');

// 3. Juntemos los arreglos de forma segura antes de enviarlos
const allPromises = [...operations, ...reportOperations];

    await this.prisma.$transaction(allPromises);
  }
}
