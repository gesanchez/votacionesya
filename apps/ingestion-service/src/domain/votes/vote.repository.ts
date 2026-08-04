import { VotingResultEvent } from '@votacionesya/types';
import { IMessage, IMessaging } from "@votacionesya/types";

export interface VoteRepository {
  processResult(payload: VotingResultEvent): Promise<void>;
  loadInitialData(): Promise<void>;
}

export interface VoteMessaging {
  send(payload: VotingResultEvent): Promise<void>;
}