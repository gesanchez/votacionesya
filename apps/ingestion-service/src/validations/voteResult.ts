import { z } from 'zod';

export const VotingResultSchema = z.object({
  machine: z.string().min(1),
  fingerprint: z.string().min(1),
  tableNumber: z.number().int().positive(),
  votingCenter: z.string().min(1),
  municipality: z.string().min(1),
  state: z.string().min(1),
  votes: z.record(z.string(), z.number().int().nonnegative()),
  totalVoters: z.number().int().nonnegative(),
});

export type VotingResultInput = z.infer<typeof VotingResultSchema>;

export interface VotingResultEvent {
  id: string;
  machine: string;
  tableNumber: number;
  votingCenter: string;
  municipality: string;
  state: string;
  votes: Record<string, number>;
  totalVoters: number;
  timestamp: string;
}
