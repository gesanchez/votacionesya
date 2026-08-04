import { PinoLoggerAdapter } from './infrastructure/logging/pino-logger.adapter';
import { RedisCacheAdapter } from './infrastructure/cache/redis-cache.adapter';
import { AWSMessagingAdapter } from './infrastructure/messaging/aws.adapter';
import { VoteService, VoteMessagingRepository} from './domain/votes';
import { CandidateCacheRepository, CandidatePrismaRepository} from './domain/candidates';
import { MachineCacheRepository, MachinePrismaRepository } from './domain/machines';
import { prisma } from './config/prisma';

class AppContainer {
  private _voteService!: VoteService;
  private _logger!: PinoLoggerAdapter;

  public async init(): Promise<void> {
    this._logger = new PinoLoggerAdapter();
    const cacheClient = new RedisCacheAdapter();

    // Candidate
    const candidatePrismaRepo = new CandidatePrismaRepository(prisma);
    const candidateCacheRepo = new CandidateCacheRepository(cacheClient, candidatePrismaRepo);

    // Machine
    const machinePrismaRepo = new MachinePrismaRepository(prisma);
    const machineCacheRepo = new MachineCacheRepository(cacheClient, machinePrismaRepo);

    // Vote
    const messageClient = new AWSMessagingAdapter();
    const messageRepo = new VoteMessagingRepository(messageClient)
    this._voteService = new VoteService(candidateCacheRepo, machineCacheRepo,messageRepo, this._logger);
    this._voteService.loadInitialData();
  }

  get voteService() {
    return this._voteService;
  }

  get logger() {
    return this._logger;
  }
}

export const container = new AppContainer();