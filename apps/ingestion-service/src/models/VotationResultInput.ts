import * as z from "zod"; 
import { VotingResultSchema } from '../validations/VoteResult';

export type VotingResultInput = z.infer<typeof VotingResultSchema>;