import { PinoLoggerAdapter } from './infrastructure/logging/pino-logger.adapter';
import { RedisCacheAdapter } from './infrastructure/cache/redis-cache.adapter';
import { AWSMessagingAdapter } from './infrastructure/messaging/aws.adapter';
import { VoteService, VoteMessagingRepository} from './domain/votes';
import { CandidateCacheRepository, CandidatePrismaRepository} from './domain/candidates';
import { MachineCacheRepository, MachinePrismaRepository } from './domain/machines';
import { VoteController } from './infrastructure/http/controllers/vote.controller';
import { prisma } from './config/prisma';

class AppContainer {
  private _voteService!: VoteService;
  private _voteController!: VoteController;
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

    // HTTP Infrastructure Layer Graph
    this._voteController = new VoteController(this.voteService);
  }

  get voteService() {
    return this._voteService;
  }

  get voteController() {
    return this._voteController;
  }

  get logger() {
    return this._logger;
  }
}

export const container = new AppContainer();