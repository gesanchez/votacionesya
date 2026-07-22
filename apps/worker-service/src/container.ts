import { VotePrismaRepository, VoteService, VoteCacheRepository } from './domain/votes';
import { prisma } from './config/prisma';
import { PinoLoggerAdapter } from './infrastructure/logging/pino-logger.adapter';
import { RedisCacheAdapter } from './infrastructure/cache/redis-cache.adapter';
import { ILogger, ICacheClient } from '@votacionesya/types';

class AppContainer {
  private votePrismaRepository!: VotePrismaRepository;
  private voteCacheRepository!: VoteCacheRepository;
  private _voteService!: VoteService;
  private _logger!: ILogger;
  private _cache!: ICacheClient;

    // Initialize all layers from bottom to top
  public async init(): Promise<void> {

    this._cache = new RedisCacheAdapter();
    this._logger = new PinoLoggerAdapter();
    this.votePrismaRepository = new VotePrismaRepository(prisma);
    this.voteCacheRepository = new VoteCacheRepository(this.votePrismaRepository, this._cache);
    this._voteService = new VoteService(this.voteCacheRepository, this._logger);
  }

  get voteService() {
    return this._voteService;
  }
  get logger() {
    return this._logger;
  }
  get cache() {
    return this._cache;
  }
}

export const container = new AppContainer();