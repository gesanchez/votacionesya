import { MachineRepository } from './machine.repository';
import { PrismaClient } from '@prisma/client';

export class MachinePrismaRepository implements MachineRepository {
  private db: PrismaClient;
  constructor(client: PrismaClient) {
    this.db = client;
  }

  async isValidMachine(machineId: string, fingerprint: string): Promise<boolean> {
    const machine = await this.db.votingMachine.findUnique({
      where: { id: machineId },
    });

    if (!machine) {
      return false;
    }

    return machine.fingerprint === fingerprint;
  }
  
  async hasVoted(machineId: string): Promise<boolean> {
    const result = await this.db.votingResult.findFirst({
      where: {
        machineId: machineId,
      },
    })
    return result !== null;
  }
}