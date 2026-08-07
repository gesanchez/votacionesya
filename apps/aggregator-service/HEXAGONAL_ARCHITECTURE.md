# Hexagonal Architecture Refactoring Guide for `aggregator-service`

Just like the other services, we want to align `aggregator-service` with the **strict Hexagonal Architecture (Ports and Adapters)** and **Package-by-Feature** approach. 

Right now, the aggregator service is quite small, but it still has a few architectural leaks:
1. `index.ts` handles Dependency Injection.
2. The domain interfaces are grouped in a generic `Interfaces.ts` file instead of distinct Ports.
3. The service lives in an `application/` folder rather than being packaged by feature inside `domain/`.

Here is exactly how to restructure this project to match the gold standard we established in the other services!

---

## 📂 Recommended Target Folder Structure

```text
src/
├── domain/                  # The absolute core. NO external libraries.
│   └── aggregations/        # FEATURE: Aggregations
│       ├── aggregation.service.ts           # (Currently: application/AggregationService.ts)
│       ├── vote.reader.port.ts              # Interface: "I need to read votes"
│       └── result.publisher.port.ts         # Interface: "I need to publish results"
│
├── infrastructure/          # Adapters (Implementations of the Ports)
│   ├── cache/               
│   │   └── RedisVoteReader.ts               # Implements vote.reader.port.ts using ioredis
│   └── storage/             
│       └── S3ResultPublisher.ts             # Implements result.publisher.port.ts using AWS SDK
│
├── config/                  
│   └── env.ts                               # Any environment parsing logic
│
├── container.ts             # NEW: Dependency Injection (wires domain & infra)
└── index.ts                 # Entrypoint: Imports env, container, and calls start()
```

---

## 🔄 Step-by-Step Refactoring Plan

### Step 1: Fix the `dotenv` bug and extract DI (`container.ts`)
Just like the other services, we need to extract the `new RedisVoteReader()` logic out of `index.ts` so we can safely load environment variables *first*.

```typescript
// src/container.ts
import { AggregationService } from './domain/aggregations/aggregation.service';
import { RedisVoteReader } from './infrastructure/cache/RedisVoteReader';
import { S3ResultPublisher } from './infrastructure/storage/S3ResultPublisher';

class AppContainer {
  public aggregationService!: AggregationService;
  
  public init() {
    const reader = new RedisVoteReader(process.env.REDIS_URL || 'redis://localhost:6379');
    const publisher = new S3ResultPublisher(
      process.env.AWS_REGION || 'us-east-1',
      process.env.S3_ENDPOINT || 'http://localhost:4566',
      process.env.BUCKET_NAME || 'voting-results'
    );

    this.aggregationService = new AggregationService(reader, publisher);
  }
}

export const container = new AppContainer();
```

### Step 2: Split `Interfaces.ts` into explicit Ports
Right now you have `src/domain/Interfaces.ts`. Delete that file. Instead, create two distinct ports (interfaces) inside your new feature folder (`src/domain/aggregations/`). This way, your domain explicitly states its external dependencies.

```typescript
// src/domain/aggregations/vote.reader.port.ts
export interface VoteReaderPort {
  readVotes(): Promise<any>; // use your actual types
}

// src/domain/aggregations/result.publisher.port.ts
export interface ResultPublisherPort {
  publish(result: any): Promise<void>;
}
```

### Step 3: Move and update `AggregationService`
Move `application/AggregationService.ts` to `domain/aggregations/aggregation.service.ts`. Make sure its constructor depends on the new Ports, **not** the concrete classes!

```typescript
// src/domain/aggregations/aggregation.service.ts
import { VoteReaderPort } from './vote.reader.port';
import { ResultPublisherPort } from './result.publisher.port';

export class AggregationService {
  constructor(
    private reader: VoteReaderPort,
    private publisher: ResultPublisherPort
  ) {}
  
  async start() {
    // ... your interval/cron logic here ...
  }
}
```

### Step 4: Clean up `index.ts`
Your `index.ts` becomes incredibly simple and safe from hoisting bugs!

```typescript
// src/index.ts
import 'dotenv/config'; // <-- Fixes the env loading issue!
import { container } from './container';

async function start() {
  try {
    container.init();
    await container.aggregationService.start();
    console.log('Aggregator Service is running...');
  } catch (err) {
    console.error('Fatal: Aggregator Service failed to start', err);
    process.exit(1);
  }
}

start();
```

---

## ✅ Why do this?
By applying this structure, **all three of your services** (`ingestion`, `worker`, and `aggregator`) now share the exact same architectural DNA. 
Any developer jumping between these microservices will instantly know where to find the domain logic, where the external SDKs live, and how dependencies are wired together!
