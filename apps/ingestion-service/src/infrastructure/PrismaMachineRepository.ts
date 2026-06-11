import { prisma } from '@votacionesya/database';
import { MachineRepository } from '../domain/MachineRepository';

export class PrismaMachineRepository implements MachineRepository {
  private prisma = prisma;

  constructor() {
  }

  async isValidMachine(machineId: string, fingerprint: string): Promise<boolean> {
    const machine = await this.prisma.votingMachine.findUnique({
      where: { id: machineId },
    });

    if (!machine) {
      return false;
    }

    return machine.fingerprint === fingerprint;
  }
}
