# Hexagonal Architecture Refactoring Guide for `ingestion-service`

Currently, `ingestion-service` is structured with some good separation (having `infrastructure` and `application` folders), but it still tightly couples HTTP routing, Dependency Injection, and Application logic in `index.ts`. 

To achieve a true **Hexagonal Architecture** (using **Package-by-Feature**), we need to clearly separate the Domain, the Infrastructure, and the Presentation (HTTP) layers.

## 🏛 The Core Goal
1. **`index.ts` should be dumb:** It should only start the server. It should not know how a vote is processed.
2. **Controllers handle HTTP:** The Fastify routes should live in their own Driving Adapter layer.
3. **Domain owns the Ports:** `VoteService` should depend on interfaces (Ports) defined in the domain, not concrete classes from the `infrastructure` folder.

---

## 📂 Recommended Target Folder Structure

Here is how you should restructure your `src/` folder to achieve Hexagonal Architecture by Feature:

```text
src/
├── domain/                  # The absolute core. NO Fastify, NO SQS, NO Prisma.
│   └── votes/               # FEATURE: Votes
│       ├── vote.service.ts                  # (Currently: application/VoteService.ts)
│       ├── vote.queue.port.ts               # Interface: "I need to enqueue votes"
│       ├── machine.repository.port.ts       # Interface: "I need to validate machines"
│       └── candidate.store.port.ts          # Interface: "I need to validate candidates"
│
├── infrastructure/          # External connections (Adapters)
│   ├── database/
│   │   ├── PrismaMachineRepository.ts       # Implements machine.repository.port.ts
│   │   └── PrismaCandidateLoader.ts
│   ├── cache/
│   │   ├── RedisVoterStore.ts               # Implements machine.store.port.ts
│   │   └── RedisCandidateStore.ts           # Implements candidate.store.port.ts
│   └── messaging/
│       └── SQSVoteQueue.ts                  # Implements vote.queue.port.ts
│
├── http/                    # (Or 'entrypoints') Your Driving Adapters!
│   ├── controllers/
│   │   └── vote.controller.ts               # Parses Fastify requests and calls VoteService
│   └── routes.ts                            # Maps Fastify routes to controllers
│
├── config/                  # Configuration files
│   ├── fastify.ts                           # Fastify instance setup
│   └── env.ts
│
├── validations/             # DTOs and Zod Schemas
│   └── VoteResult.ts
│
├── container.ts             # NEW: Move all your 'new SQSVoteQueue()' logic here!
└── index.ts                 # Just imports the app and calls start()
```

---

## 🔄 Step-by-Step Refactoring Plan

### Step 1: Extract the Dependency Injection (`container.ts`)
Right now, `index.ts` instantiates all the classes (`new SQSVoteQueue()`, `new RedisVoterStore()`). Move this into a dedicated `container.ts` file that acts as your Dependency Injector.

```typescript
// src/container.ts
import { VoteService } from './domain/votes/vote.service';
import { SQSVoteQueue } from './infrastructure/messaging/SQSVoteQueue';
// ... imports

export const container = {
  voteQueue: new SQSVoteQueue(/* ... */),
  machineRepo: new PrismaMachineRepository(),
  // ...
};

container.voteService = new VoteService(
  container.voteQueue, 
  container.machineStore, 
  container.machineRepo, 
  container.candidateStore
);
```

### Step 2: Define Ports in the Domain
Go into your `VoteService.ts` and make sure it relies on **Interfaces**, not the concrete classes.
```typescript
// src/domain/votes/vote.queue.port.ts
export interface VoteQueuePort {
  enqueue(vote: VotingResult): Promise<void>;
}

// src/domain/votes/vote.service.ts
export class VoteService {
  constructor(
    private queue: VoteQueuePort, // <-- Depends on the Interface, NOT SQSVoteQueue!
    // ...
  ) {}
}
```

### Step 3: Extract the Controller (`http/controllers/vote.controller.ts`)
Pull the `fastify.post('/vote', ...)` logic out of `index.ts`. A controller's only job is to deal with HTTP (status codes, headers, parsing body) and then pass the data to the Domain.

```typescript
// src/http/controllers/vote.controller.ts
import { FastifyRequest, FastifyReply } from 'fastify';
import { container } from '../../container';
import { VotingResultSchema } from '../../validations/VoteResult';

export async function submitVoteController(request: FastifyRequest, reply: FastifyReply) {
  const parsed = VotingResultSchema.safeParse(request.body);
  if (!parsed.success) {
    return reply.status(400).send({ error: 'Validation failed' });
  }

  try {
    // Calls the Domain Service
    const id = await container.voteService.submitResult(parsed.data);
    return reply.status(202).send({ status: 'Accepted', id });
  } catch (error: any) {
    // Handle specific domain errors and map them to HTTP status codes
    if (error.message === 'INVALID_MACHINE') return reply.status(403).send(...);
    // ...
  }
}
```

### Step 4: Clean up `index.ts`
Your `index.ts` should now be incredibly small. It just wires up Fastify and starts the server.

```typescript
// src/index.ts
import Fastify from 'fastify';
import { submitVoteController } from './http/controllers/vote.controller';
import { container } from './container';

const fastify = Fastify({ logger: true });

// Register routes
fastify.post('/vote', submitVoteController);
fastify.get('/health', async () => ({ status: 'ok' }));

const start = async () => {
  await container.voteService.start(container.candidateLoader);
  await fastify.listen({ port: 3001, host: '0.0.0.0' });
};

start();
```

---

## ✅ Why do this?
By refactoring this way:
1. **You can test `VoteService` easily:** Just pass fake classes that implement the Ports (interfaces). You don't need Redis or SQS running to unit test your business logic.
2. **You can test `vote.controller.ts` easily:** Just mock the `voteService.submitResult` function to see if Fastify returns the correct `403` or `400` status codes.
3. **Code readability:** `index.ts` is no longer a massive file doing DI, Validation, Error Handling, and Server Startup all at once!
