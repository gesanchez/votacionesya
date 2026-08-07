# Hexagonal Architecture in `ingestion-service`

This repository follows **strict Hexagonal Architecture** (Ports and Adapters) combined with **Package-by-Feature** organization. The architecture ensures that the core business logic is completely isolated from external frameworks, databases, caches, and even the HTTP server itself.

## 🏛 The Core Rule: Dependency Inversion
The most important rule in this architecture is the **Dependency Rule**: *Outer layers can depend on inner layers, but inner layers must NEVER depend on outer layers.*

- **Domain** knows nothing about **Infrastructure**.
- **Infrastructure** knows about **Domain**.
- **Dependencies** point inwards.

---

## 📂 Folder Structure & Organization

In the `ingestion-service`, we treat *everything* outside the domain as an Adapter (the "Purist" approach). This means that even the HTTP routes and controllers live inside the `infrastructure/` folder because they are simply a "Driving Adapter" for the domain.

Here is how the project is structured:

```text
src/
├── domain/                  # The absolute core. NO external libraries allowed here (no SQS, Fastify, Redis, etc.)
│   │                        # Organized by Feature (Vertical Slicing):
│   ├── candidates/          # FEATURE: Candidates (Entities, Ports, Services)
│   ├── machines/            # FEATURE: Machines (Entities, Ports, Services)
│   └── votes/               # FEATURE: Votes (Entities, Ports, Services)
│
├── infrastructure/          # ALL external connections and delivery mechanisms (Adapters)
│   ├── http/                # DRIVING Adapter: Fastify Routes & Controllers
│   ├── cache/               # DRIVEN Adapter: Redis implementations
│   ├── messaging/           # DRIVEN Adapter: SQS implementations
│   └── logging/             # DRIVEN Adapter: Pino logger implementations
│
├── validations/             # DTOs and Zod Schemas for request validation
│
├── config/                  # Configuration files (env parsing, connection setups)
│
├── container.ts             # Dependency Injection: Where Infrastructure is wired into Domain
└── index.ts                 # Just imports the container, sets up Fastify, and calls start()
```

### 📝 Key Architectural Concepts in this Service

#### 1. The HTTP Layer is just an Adapter
Because `http/` lives inside `infrastructure/`, the Fastify routes and controllers are strictly treated as **Driving Adapters**. Their only job is to receive a JSON payload, validate it using the `validations/` folder, and pass the generic data to the Domain Services. The Domain does not know it is being triggered by an HTTP request.

#### 2. Package by Feature in the Domain
The Domain is split into `candidates/`, `machines/`, and `votes/`. Inside each of these folders, you will find:
* **Entities:** Pure TypeScript interfaces representing the business object.
* **Ports:** Interfaces defining what the domain needs (e.g., `vote.queue.port.ts`).
* **Services:** The core orchestrators of business logic.

#### 3. The `container.ts` orchestrates the wiring
Because the `domain/` cannot import from `infrastructure/`, the `container.ts` is responsible for instantiating the Redis clients, SQS queues, and Loggers, and injecting them into the Domain Services. `index.ts` remains completely clean and only handles the final application startup.

---

## 🔄 How a Request Flows

Let's look at the flow of an incoming Vote HTTP request:

```mermaid
sequenceDiagram
    participant Client as Voting Machine
    participant Router as Fastify (infra/http)
    participant Controller as VoteController (infra/http)
    participant Service as VoteService (domain/votes)
    participant Validation as Validations (Cache/DB)
    participant Queue as SQSVoteQueue (infra/messaging)
    
    Client->>Router: 1. POST /vote
    Router->>Controller: 2. Route request
    Controller->>Controller: 3. Zod schema validation
    Controller->>Service: 4. Calls submitResult(payload)
    Service->>Validation: 5. Validates Machine & Candidates
    Service->>Queue: 6. enqueue(payload)
    Queue-->>Service: 7. Success (Message in SQS)
    Service-->>Controller: 8. Returns success ID
    Controller-->>Client: 9. HTTP 202 Accepted
```

## ✅ Benefits Achieved
1. **True Portability:** If we ever decide to trigger vote ingestion via WebSockets or a GraphQL endpoint instead of REST, we only add a new Driving Adapter in `infrastructure/`. The `domain/` remains completely untouched.
2. **High Testability:** We can test `VoteService` by injecting mock queues and mock machine stores without needing Redis or SQS running locally.
3. **Clean Startup:** Our `index.ts` is minimal and safe. Dependency instantiation is deferred and explicitly controlled via `container.ts`, preventing issues like environment variables loading out of order.
