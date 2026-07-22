# Hexagonal Architecture (Ports and Adapters) in `worker-service`

This repository follows **Hexagonal Architecture** (also known as Ports and Adapters) combined with **Package-by-Feature** organization. The main goal of this architecture is to separate the core business logic from external concerns (like databases, message queues, and caches). This ensures the application is highly testable, maintainable, and loosely coupled.

## 🏛 The Core Rule: Dependency Inversion
The most important rule in this architecture is the **Dependency Rule**: *Outer layers can depend on inner layers, but inner layers must NEVER depend on outer layers.*

- **Domain** knows nothing about **Infrastructure**.
- **Infrastructure** knows about **Domain**.
- **Dependencies** point inwards.

---

## 📂 Folder Structure & Where to Put Files

A clean directory structure is essential for Hexagonal Architecture. This project uses **Package-by-Feature** (or Module-driven design) inside the Domain. Instead of grouping files by type (e.g., a huge `ports` folder), files are grouped by the feature they belong to (e.g., `votes`). This is highly recommended because it keeps related concepts tightly cohesive!

Here is how files should be organized:

```text
src/
├── domain/                  # The absolute core. NO external libraries allowed here (no SQS, Prisma, Express, etc.)
│   ├── votes/               # FEATURE: Votes. All vote-related domain logic lives here!
│   │   ├── vote.service.ts        # Domain Service: Orchestrates business logic
│   │   ├── vote.repository.ts     # The "Port" (Interface): "I need something to save votes"
│   │   └── vote.cache.ts          # Decorator: Implements the Port to add caching
│   │
│   └── candidates/          # FEATURE: Candidates. All candidate-related domain logic.
│       ├── candidate.service.ts
│       └── candidate.repository.ts
│
├── infrastructure/          # The implementations of your Domain Ports. External libraries GO HERE.
│   ├── database/            # Things talking to your DB
│   │   └── PrismaVoteRepository.ts  # Implements vote.repository.ts using @prisma/client
│   ├── cache/               # Things talking to Redis/Memcached
│   │   └── RedisVoteCache.ts        # Implements Cache interfaces using ioredis
│   └── external-apis/       # If you need to call another microservice
│       └── UserServiceClient.ts     # Implements a port using axios/fetch
│
├── workers/                 # (Or 'entrypoints' / 'presentation'). How the outside world talks to your app.
│   ├── transmission.consumer.ts     # Listens to SQS and calls Domain Services (Driving Adapter)
│   └── cron.jobs.ts                 # Triggers based on time and calls Domain Services
│
├── config/                  # Configuration files and connections
│   ├── sqs.ts                       # AWS SQS client initialization
│   └── env.ts                       # Environment variable parsing
│
└── container.ts             # Dependency Injection: Where Infrastructure is wired into Domain
```

### 📝 Practical Examples: Where does my file go?

1. **I want to add an AWS S3 uploader to save backup receipts.**
   - **Step 1:** Create `receipt.repository.ts` (Interface / Port) inside a domain feature folder, e.g., `src/domain/receipts/`.
   - **Step 2:** Create `S3ReceiptRepository.ts` (Class implementing the port using AWS SDK) inside `src/infrastructure/storage/`.
   - **Step 3:** Pass `S3ReceiptRepository` into your Domain Service in `container.ts`.

2. **I want to add a REST API endpoint to trigger a manual sync.**
   - You are creating a *new entry point* to the application.
   - Create `sync.controller.ts` inside a new folder like `src/http/` or `src/entrypoints/`. This controller will parse the HTTP request and call your Domain Service.

3. **I need to format the vote data before it goes into the database.**
   - This is **business logic**.
   - It belongs in `src/domain/votes/vote.service.ts` (or a dedicated domain utility), *before* calling the repository.

---

## 🔄 How a Request Flows

Let's look at the flow of a single SQS message through the Hexagon:

```mermaid
sequenceDiagram
    participant SQS as AWS SQS (Outside)
    participant Consumer as transmission.consumer (Driving Adapter)
    participant Service as VoteService (Domain)
    participant CacheRepo as VoteCacheRepository (Decorator)
    participant DBRepo as PrismaVoteRepository (Driven Adapter)
    participant DB as Postgres DB (Outside)
    
    SQS->>Consumer: 1. Polls message from Queue
    Consumer->>Consumer: 2. Parses JSON
    Consumer->>Service: 3. Calls processVote(payload, ack)
    Service->>CacheRepo: 4. Flushes batch via saveVoteResult()
    CacheRepo->>DBRepo: 5. Calls DB Repo (Prisma)
    DBRepo->>DB: 6. Executes SQL Transaction
    DB-->>DBRepo: 7. Success
    CacheRepo->>CacheRepo: 8. Saves to Redis (savingTotalVotes)
    Service->>Consumer: 9. Executes injected ack() callback
    Consumer->>SQS: 10. Deletes message from Queue
```

## ✅ Benefits Achieved
1. **Testability:** You can easily unit test `VoteService` by passing mock repositories (implementing `VoteRepository`) and mock `ack` callbacks. No need to spin up PostgreSQL or AWS localstack!
2. **Flexibility:** If you decide to switch from Prisma to TypeORM, or from SQS to RabbitMQ, you only change the adapters. The Domain layer (`VoteService`) remains completely untouched.
3. **Safety:** Because the cache logic (`vote.cache.ts`) wraps the DB logic using a Decorator pattern, the Domain layer stays clean and the cache is guaranteed to only update when the DB transaction succeeds.
