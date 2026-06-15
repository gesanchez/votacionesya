import * as z from "zod"; 

export const VotingResultSchema = z.object({
  machineId: z.string().min(1),
  fingerprint: z.string().min(1),
  electionId: z.string().min(1),
  totalVoters: z.number().int().positive(),
  blankVotes: z.number().int().positive(),
  nullVotes: z.number().int().positive(),
  hashSignature: z.hash("sha256"),
  votes: z.array(
    z.object({
      candidateId: z.string().min(1),
      votes: z.number().int().positive(),
    })
  ),
});
