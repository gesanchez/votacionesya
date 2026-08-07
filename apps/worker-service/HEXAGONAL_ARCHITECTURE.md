# Hexagonal Architecture in `worker-service`

This repository follows a blend of **Hexagonal Architecture (Ports and Adapters)** and **Package-by-Feature (Vertical Slicing)**. The architecture separates the core business logic from the HTTP/SQS delivery mechanisms and generic infrastructure clients, while keeping feature-specific database adapters highly cohesive.

## 🏛 The Core Philosophy
1. **Dependency Inversion:** Outer layers (SQS Consumers, entry points) depend on the Domain Services.
2. **Feature Cohesion:** If an adapter (like a Prisma repository) is exclusively used by one feature, it lives inside that feature's folder for maximum cohesion.
3. **Generic Infrastructure:** Reusable infrastructure clients (like Redis connections or Logging) live in the `infrastructure/` folder.

---

## 📂 Actual Folder Structure

Here is the exact layout of the `worker-service` as it currently stands:

```text
src/
├── domain/                  # Organized strictly by Feature (Vertical Slicing)
│   └── votes/               # FEATURE: Votes
│       ├── vote.service.ts        # Domain Service: Business logic for processing votes
│       ├── vote.repository.ts     # The "Port" (Interface): Defines what the service needs to save votes
│       ├── vote.cache.ts          # Decorator: Orchestrates caching (Wraps the DB call)
│       └── vote.prisma.ts         # Driven Adapter: Implements the Port using @prisma/client
│
├── infrastructure/          # Generic, reusable technical implementations (Adapters)
│   ├── cache/               
│   │   └── redis-cache.adapter.ts   # Implements generic ICacheClient using ioredis
│   └── logging/             
│       └── pino-logger.adapter.ts   # Implements generic ILogger using Pino
│
├── workers/                 # Driving Adapters (How the outside world triggers the app)
│   └── transmission.consumer.ts     # Listens to SQS, defines the 'ack' callback, and calls VoteService
│
├── config/                  # Configuration & external connections
│   ├── sqs.ts                       # AWS SQS initialization
│   ├── redis.ts                     # Redis connection logic
│   └── prisma.ts                    # Prisma client initialization
│
├── container.ts             # Dependency Injection: Wires the Infrastructure Adapters into the Domain
└── index.ts                 # Entrypoint: Loads dotenv, initializes container, and starts the worker
```

### 📝 Key Architectural Choices Made Here

1. **Feature-Slicing the Prisma Adapter:** You chose to put `vote.prisma.ts` inside `domain/votes/`. While a "purist" might put it in `infrastructure/`, keeping it inside the feature folder is a fantastic, pragmatic choice. It ensures that if a developer needs to modify how a "Vote" is saved, they only have to open one folder. 
2. **Generic Cache Adapter:** Notice that `redis-cache.adapter.ts` is in `infrastructure/`. Why? Because it just implements `ICacheClient`. It doesn't know anything about "Votes". It is purely generic technical infrastructure.
3. **The Decorator Pattern:** `vote.cache.ts` acts as a middleman. It implements `VoteRepository` but accepts both the DB Repo and the `ICacheClient`. It guarantees that Redis is only updated if the Prisma transaction succeeds.

---

## 🔄 How a Request Flows (Sequence Diagram)

Here is the exact flow of a single SQS message passing through your current architecture:

```mermaid
sequenceDiagram
    participant SQS as AWS SQS (Outside)
    participant Consumer as transmission.consumer (workers/)
    participant Service as VoteService (domain/votes/)
    participant CacheDecorator as VoteCache (domain/votes/)
    participant DBRepo as VotePrisma (domain/votes/)
    participant DB as Postgres DB (Outside)
    participant RedisAdapter as RedisCacheAdapter (infrastructure/cache/)
    participant Redis as Redis Server (Outside)
    
    SQS->>Consumer: 1. Polls message from Queue
    Consumer->>Consumer: 2. Parses JSON
    Consumer->>Service: 3. Calls processVote(payload, ackCallback)
    Service->>CacheDecorator: 4. Flushes batch via saveVoteResult()
    CacheDecorator->>DBRepo: 5. Delegates save to Prisma adapter
    DBRepo->>DB: 6. Executes SQL Transaction
    DB-->>DBRepo: 7. Success
    DBRepo-->>CacheDecorator: 8. Return
    CacheDecorator->>RedisAdapter: 9. Calls this.cache.set() (via ICacheClient)
    RedisAdapter->>Redis: 10. Updates Redis cache
    Redis-->>RedisAdapter: 11. Success
    CacheDecorator-->>Service: 12. Return
    Service->>Consumer: 13. Executes injected ackCallback()
    Consumer->>SQS: 14. Deletes message from Queue
```

## ✅ Benefits Achieved
1. **Safety from Data Loss:** Because the consumer passes an `ackCallback` that is only executed after the DB succeeds, SQS messages are never deleted prematurely.
2. **Safety from Cache Desync:** Because `vote.cache.ts` relies on the `await` of the DB call, the cache is strictly updated *only* when the DB confirms the save.
3. **High Cohesion:** Everything required to understand how a Vote is processed and saved is located in a single `domain/votes/` directory.
