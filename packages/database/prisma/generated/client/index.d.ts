
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Election
 * 
 */
export type Election = $Result.DefaultSelection<Prisma.$ElectionPayload>
/**
 * Model VotingMachine
 * 
 */
export type VotingMachine = $Result.DefaultSelection<Prisma.$VotingMachinePayload>
/**
 * Model VotingTable
 * 
 */
export type VotingTable = $Result.DefaultSelection<Prisma.$VotingTablePayload>
/**
 * Model VotingCenter
 * 
 */
export type VotingCenter = $Result.DefaultSelection<Prisma.$VotingCenterPayload>
/**
 * Model VotingMunicipality
 * 
 */
export type VotingMunicipality = $Result.DefaultSelection<Prisma.$VotingMunicipalityPayload>
/**
 * Model VotingState
 * 
 */
export type VotingState = $Result.DefaultSelection<Prisma.$VotingStatePayload>
/**
 * Model VotingResult
 * 
 */
export type VotingResult = $Result.DefaultSelection<Prisma.$VotingResultPayload>
/**
 * Model TransmissionReport
 * 
 */
export type TransmissionReport = $Result.DefaultSelection<Prisma.$TransmissionReportPayload>
/**
 * Model CandidateVote
 * 
 */
export type CandidateVote = $Result.DefaultSelection<Prisma.$CandidateVotePayload>
/**
 * Model Candidate
 * 
 */
export type Candidate = $Result.DefaultSelection<Prisma.$CandidatePayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Elections
 * const elections = await prisma.election.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Elections
   * const elections = await prisma.election.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.election`: Exposes CRUD operations for the **Election** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Elections
    * const elections = await prisma.election.findMany()
    * ```
    */
  get election(): Prisma.ElectionDelegate<ExtArgs>;

  /**
   * `prisma.votingMachine`: Exposes CRUD operations for the **VotingMachine** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingMachines
    * const votingMachines = await prisma.votingMachine.findMany()
    * ```
    */
  get votingMachine(): Prisma.VotingMachineDelegate<ExtArgs>;

  /**
   * `prisma.votingTable`: Exposes CRUD operations for the **VotingTable** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingTables
    * const votingTables = await prisma.votingTable.findMany()
    * ```
    */
  get votingTable(): Prisma.VotingTableDelegate<ExtArgs>;

  /**
   * `prisma.votingCenter`: Exposes CRUD operations for the **VotingCenter** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingCenters
    * const votingCenters = await prisma.votingCenter.findMany()
    * ```
    */
  get votingCenter(): Prisma.VotingCenterDelegate<ExtArgs>;

  /**
   * `prisma.votingMunicipality`: Exposes CRUD operations for the **VotingMunicipality** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingMunicipalities
    * const votingMunicipalities = await prisma.votingMunicipality.findMany()
    * ```
    */
  get votingMunicipality(): Prisma.VotingMunicipalityDelegate<ExtArgs>;

  /**
   * `prisma.votingState`: Exposes CRUD operations for the **VotingState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingStates
    * const votingStates = await prisma.votingState.findMany()
    * ```
    */
  get votingState(): Prisma.VotingStateDelegate<ExtArgs>;

  /**
   * `prisma.votingResult`: Exposes CRUD operations for the **VotingResult** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more VotingResults
    * const votingResults = await prisma.votingResult.findMany()
    * ```
    */
  get votingResult(): Prisma.VotingResultDelegate<ExtArgs>;

  /**
   * `prisma.transmissionReport`: Exposes CRUD operations for the **TransmissionReport** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TransmissionReports
    * const transmissionReports = await prisma.transmissionReport.findMany()
    * ```
    */
  get transmissionReport(): Prisma.TransmissionReportDelegate<ExtArgs>;

  /**
   * `prisma.candidateVote`: Exposes CRUD operations for the **CandidateVote** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more CandidateVotes
    * const candidateVotes = await prisma.candidateVote.findMany()
    * ```
    */
  get candidateVote(): Prisma.CandidateVoteDelegate<ExtArgs>;

  /**
   * `prisma.candidate`: Exposes CRUD operations for the **Candidate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Candidates
    * const candidates = await prisma.candidate.findMany()
    * ```
    */
  get candidate(): Prisma.CandidateDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Election: 'Election',
    VotingMachine: 'VotingMachine',
    VotingTable: 'VotingTable',
    VotingCenter: 'VotingCenter',
    VotingMunicipality: 'VotingMunicipality',
    VotingState: 'VotingState',
    VotingResult: 'VotingResult',
    TransmissionReport: 'TransmissionReport',
    CandidateVote: 'CandidateVote',
    Candidate: 'Candidate'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "election" | "votingMachine" | "votingTable" | "votingCenter" | "votingMunicipality" | "votingState" | "votingResult" | "transmissionReport" | "candidateVote" | "candidate"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Election: {
        payload: Prisma.$ElectionPayload<ExtArgs>
        fields: Prisma.ElectionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ElectionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ElectionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          findFirst: {
            args: Prisma.ElectionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ElectionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          findMany: {
            args: Prisma.ElectionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>[]
          }
          create: {
            args: Prisma.ElectionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          createMany: {
            args: Prisma.ElectionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.ElectionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>[]
          }
          delete: {
            args: Prisma.ElectionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          update: {
            args: Prisma.ElectionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          deleteMany: {
            args: Prisma.ElectionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ElectionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ElectionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ElectionPayload>
          }
          aggregate: {
            args: Prisma.ElectionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateElection>
          }
          groupBy: {
            args: Prisma.ElectionGroupByArgs<ExtArgs>
            result: $Utils.Optional<ElectionGroupByOutputType>[]
          }
          count: {
            args: Prisma.ElectionCountArgs<ExtArgs>
            result: $Utils.Optional<ElectionCountAggregateOutputType> | number
          }
        }
      }
      VotingMachine: {
        payload: Prisma.$VotingMachinePayload<ExtArgs>
        fields: Prisma.VotingMachineFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingMachineFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingMachineFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          findFirst: {
            args: Prisma.VotingMachineFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingMachineFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          findMany: {
            args: Prisma.VotingMachineFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>[]
          }
          create: {
            args: Prisma.VotingMachineCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          createMany: {
            args: Prisma.VotingMachineCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingMachineCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>[]
          }
          delete: {
            args: Prisma.VotingMachineDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          update: {
            args: Prisma.VotingMachineUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          deleteMany: {
            args: Prisma.VotingMachineDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingMachineUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingMachineUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMachinePayload>
          }
          aggregate: {
            args: Prisma.VotingMachineAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingMachine>
          }
          groupBy: {
            args: Prisma.VotingMachineGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingMachineGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingMachineCountArgs<ExtArgs>
            result: $Utils.Optional<VotingMachineCountAggregateOutputType> | number
          }
        }
      }
      VotingTable: {
        payload: Prisma.$VotingTablePayload<ExtArgs>
        fields: Prisma.VotingTableFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingTableFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingTableFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          findFirst: {
            args: Prisma.VotingTableFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingTableFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          findMany: {
            args: Prisma.VotingTableFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>[]
          }
          create: {
            args: Prisma.VotingTableCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          createMany: {
            args: Prisma.VotingTableCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingTableCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>[]
          }
          delete: {
            args: Prisma.VotingTableDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          update: {
            args: Prisma.VotingTableUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          deleteMany: {
            args: Prisma.VotingTableDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingTableUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingTableUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingTablePayload>
          }
          aggregate: {
            args: Prisma.VotingTableAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingTable>
          }
          groupBy: {
            args: Prisma.VotingTableGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingTableGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingTableCountArgs<ExtArgs>
            result: $Utils.Optional<VotingTableCountAggregateOutputType> | number
          }
        }
      }
      VotingCenter: {
        payload: Prisma.$VotingCenterPayload<ExtArgs>
        fields: Prisma.VotingCenterFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingCenterFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingCenterFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          findFirst: {
            args: Prisma.VotingCenterFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingCenterFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          findMany: {
            args: Prisma.VotingCenterFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>[]
          }
          create: {
            args: Prisma.VotingCenterCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          createMany: {
            args: Prisma.VotingCenterCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingCenterCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>[]
          }
          delete: {
            args: Prisma.VotingCenterDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          update: {
            args: Prisma.VotingCenterUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          deleteMany: {
            args: Prisma.VotingCenterDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingCenterUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingCenterUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingCenterPayload>
          }
          aggregate: {
            args: Prisma.VotingCenterAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingCenter>
          }
          groupBy: {
            args: Prisma.VotingCenterGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingCenterGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingCenterCountArgs<ExtArgs>
            result: $Utils.Optional<VotingCenterCountAggregateOutputType> | number
          }
        }
      }
      VotingMunicipality: {
        payload: Prisma.$VotingMunicipalityPayload<ExtArgs>
        fields: Prisma.VotingMunicipalityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingMunicipalityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingMunicipalityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          findFirst: {
            args: Prisma.VotingMunicipalityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingMunicipalityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          findMany: {
            args: Prisma.VotingMunicipalityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>[]
          }
          create: {
            args: Prisma.VotingMunicipalityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          createMany: {
            args: Prisma.VotingMunicipalityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingMunicipalityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>[]
          }
          delete: {
            args: Prisma.VotingMunicipalityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          update: {
            args: Prisma.VotingMunicipalityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          deleteMany: {
            args: Prisma.VotingMunicipalityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingMunicipalityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingMunicipalityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingMunicipalityPayload>
          }
          aggregate: {
            args: Prisma.VotingMunicipalityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingMunicipality>
          }
          groupBy: {
            args: Prisma.VotingMunicipalityGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingMunicipalityGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingMunicipalityCountArgs<ExtArgs>
            result: $Utils.Optional<VotingMunicipalityCountAggregateOutputType> | number
          }
        }
      }
      VotingState: {
        payload: Prisma.$VotingStatePayload<ExtArgs>
        fields: Prisma.VotingStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          findFirst: {
            args: Prisma.VotingStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          findMany: {
            args: Prisma.VotingStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>[]
          }
          create: {
            args: Prisma.VotingStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          createMany: {
            args: Prisma.VotingStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>[]
          }
          delete: {
            args: Prisma.VotingStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          update: {
            args: Prisma.VotingStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          deleteMany: {
            args: Prisma.VotingStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingStatePayload>
          }
          aggregate: {
            args: Prisma.VotingStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingState>
          }
          groupBy: {
            args: Prisma.VotingStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingStateCountArgs<ExtArgs>
            result: $Utils.Optional<VotingStateCountAggregateOutputType> | number
          }
        }
      }
      VotingResult: {
        payload: Prisma.$VotingResultPayload<ExtArgs>
        fields: Prisma.VotingResultFieldRefs
        operations: {
          findUnique: {
            args: Prisma.VotingResultFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.VotingResultFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          findFirst: {
            args: Prisma.VotingResultFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.VotingResultFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          findMany: {
            args: Prisma.VotingResultFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>[]
          }
          create: {
            args: Prisma.VotingResultCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          createMany: {
            args: Prisma.VotingResultCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.VotingResultCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>[]
          }
          delete: {
            args: Prisma.VotingResultDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          update: {
            args: Prisma.VotingResultUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          deleteMany: {
            args: Prisma.VotingResultDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.VotingResultUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.VotingResultUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$VotingResultPayload>
          }
          aggregate: {
            args: Prisma.VotingResultAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateVotingResult>
          }
          groupBy: {
            args: Prisma.VotingResultGroupByArgs<ExtArgs>
            result: $Utils.Optional<VotingResultGroupByOutputType>[]
          }
          count: {
            args: Prisma.VotingResultCountArgs<ExtArgs>
            result: $Utils.Optional<VotingResultCountAggregateOutputType> | number
          }
        }
      }
      TransmissionReport: {
        payload: Prisma.$TransmissionReportPayload<ExtArgs>
        fields: Prisma.TransmissionReportFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TransmissionReportFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TransmissionReportFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          findFirst: {
            args: Prisma.TransmissionReportFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TransmissionReportFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          findMany: {
            args: Prisma.TransmissionReportFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>[]
          }
          create: {
            args: Prisma.TransmissionReportCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          createMany: {
            args: Prisma.TransmissionReportCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TransmissionReportCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>[]
          }
          delete: {
            args: Prisma.TransmissionReportDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          update: {
            args: Prisma.TransmissionReportUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          deleteMany: {
            args: Prisma.TransmissionReportDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TransmissionReportUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TransmissionReportUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TransmissionReportPayload>
          }
          aggregate: {
            args: Prisma.TransmissionReportAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTransmissionReport>
          }
          groupBy: {
            args: Prisma.TransmissionReportGroupByArgs<ExtArgs>
            result: $Utils.Optional<TransmissionReportGroupByOutputType>[]
          }
          count: {
            args: Prisma.TransmissionReportCountArgs<ExtArgs>
            result: $Utils.Optional<TransmissionReportCountAggregateOutputType> | number
          }
        }
      }
      CandidateVote: {
        payload: Prisma.$CandidateVotePayload<ExtArgs>
        fields: Prisma.CandidateVoteFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateVoteFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateVoteFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          findFirst: {
            args: Prisma.CandidateVoteFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateVoteFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          findMany: {
            args: Prisma.CandidateVoteFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>[]
          }
          create: {
            args: Prisma.CandidateVoteCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          createMany: {
            args: Prisma.CandidateVoteCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateVoteCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>[]
          }
          delete: {
            args: Prisma.CandidateVoteDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          update: {
            args: Prisma.CandidateVoteUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          deleteMany: {
            args: Prisma.CandidateVoteDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateVoteUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CandidateVoteUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidateVotePayload>
          }
          aggregate: {
            args: Prisma.CandidateVoteAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidateVote>
          }
          groupBy: {
            args: Prisma.CandidateVoteGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateVoteGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateVoteCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateVoteCountAggregateOutputType> | number
          }
        }
      }
      Candidate: {
        payload: Prisma.$CandidatePayload<ExtArgs>
        fields: Prisma.CandidateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CandidateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CandidateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findFirst: {
            args: Prisma.CandidateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CandidateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          findMany: {
            args: Prisma.CandidateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          create: {
            args: Prisma.CandidateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          createMany: {
            args: Prisma.CandidateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CandidateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>[]
          }
          delete: {
            args: Prisma.CandidateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          update: {
            args: Prisma.CandidateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          deleteMany: {
            args: Prisma.CandidateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CandidateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CandidateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CandidatePayload>
          }
          aggregate: {
            args: Prisma.CandidateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCandidate>
          }
          groupBy: {
            args: Prisma.CandidateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CandidateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CandidateCountArgs<ExtArgs>
            result: $Utils.Optional<CandidateCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type ElectionCountOutputType
   */

  export type ElectionCountOutputType = {
    results: number
    transmissions: number
    candidates: number
  }

  export type ElectionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | ElectionCountOutputTypeCountResultsArgs
    transmissions?: boolean | ElectionCountOutputTypeCountTransmissionsArgs
    candidates?: boolean | ElectionCountOutputTypeCountCandidatesArgs
  }

  // Custom InputTypes
  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ElectionCountOutputType
     */
    select?: ElectionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingResultWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountTransmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransmissionReportWhereInput
  }

  /**
   * ElectionCountOutputType without action
   */
  export type ElectionCountOutputTypeCountCandidatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateWhereInput
  }


  /**
   * Count Type VotingMachineCountOutputType
   */

  export type VotingMachineCountOutputType = {
    votingResults: number
    transmissions: number
  }

  export type VotingMachineCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingResults?: boolean | VotingMachineCountOutputTypeCountVotingResultsArgs
    transmissions?: boolean | VotingMachineCountOutputTypeCountTransmissionsArgs
  }

  // Custom InputTypes
  /**
   * VotingMachineCountOutputType without action
   */
  export type VotingMachineCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachineCountOutputType
     */
    select?: VotingMachineCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VotingMachineCountOutputType without action
   */
  export type VotingMachineCountOutputTypeCountVotingResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingResultWhereInput
  }

  /**
   * VotingMachineCountOutputType without action
   */
  export type VotingMachineCountOutputTypeCountTransmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransmissionReportWhereInput
  }


  /**
   * Count Type VotingCenterCountOutputType
   */

  export type VotingCenterCountOutputType = {
    votingTables: number
  }

  export type VotingCenterCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingTables?: boolean | VotingCenterCountOutputTypeCountVotingTablesArgs
  }

  // Custom InputTypes
  /**
   * VotingCenterCountOutputType without action
   */
  export type VotingCenterCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenterCountOutputType
     */
    select?: VotingCenterCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VotingCenterCountOutputType without action
   */
  export type VotingCenterCountOutputTypeCountVotingTablesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingTableWhereInput
  }


  /**
   * Count Type VotingMunicipalityCountOutputType
   */

  export type VotingMunicipalityCountOutputType = {
    votingCenters: number
  }

  export type VotingMunicipalityCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingCenters?: boolean | VotingMunicipalityCountOutputTypeCountVotingCentersArgs
  }

  // Custom InputTypes
  /**
   * VotingMunicipalityCountOutputType without action
   */
  export type VotingMunicipalityCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipalityCountOutputType
     */
    select?: VotingMunicipalityCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VotingMunicipalityCountOutputType without action
   */
  export type VotingMunicipalityCountOutputTypeCountVotingCentersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingCenterWhereInput
  }


  /**
   * Count Type VotingStateCountOutputType
   */

  export type VotingStateCountOutputType = {
    votingMunicipalities: number
  }

  export type VotingStateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingMunicipalities?: boolean | VotingStateCountOutputTypeCountVotingMunicipalitiesArgs
  }

  // Custom InputTypes
  /**
   * VotingStateCountOutputType without action
   */
  export type VotingStateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingStateCountOutputType
     */
    select?: VotingStateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * VotingStateCountOutputType without action
   */
  export type VotingStateCountOutputTypeCountVotingMunicipalitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingMunicipalityWhereInput
  }


  /**
   * Count Type TransmissionReportCountOutputType
   */

  export type TransmissionReportCountOutputType = {
    candidateVotes: number
  }

  export type TransmissionReportCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidateVotes?: boolean | TransmissionReportCountOutputTypeCountCandidateVotesArgs
  }

  // Custom InputTypes
  /**
   * TransmissionReportCountOutputType without action
   */
  export type TransmissionReportCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReportCountOutputType
     */
    select?: TransmissionReportCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TransmissionReportCountOutputType without action
   */
  export type TransmissionReportCountOutputTypeCountCandidateVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateVoteWhereInput
  }


  /**
   * Count Type CandidateCountOutputType
   */

  export type CandidateCountOutputType = {
    votingResults: number
    candidateVotes: number
    elections: number
  }

  export type CandidateCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingResults?: boolean | CandidateCountOutputTypeCountVotingResultsArgs
    candidateVotes?: boolean | CandidateCountOutputTypeCountCandidateVotesArgs
    elections?: boolean | CandidateCountOutputTypeCountElectionsArgs
  }

  // Custom InputTypes
  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateCountOutputType
     */
    select?: CandidateCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountVotingResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingResultWhereInput
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountCandidateVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateVoteWhereInput
  }

  /**
   * CandidateCountOutputType without action
   */
  export type CandidateCountOutputTypeCountElectionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ElectionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Election
   */

  export type AggregateElection = {
    _count: ElectionCountAggregateOutputType | null
    _min: ElectionMinAggregateOutputType | null
    _max: ElectionMaxAggregateOutputType | null
  }

  export type ElectionMinAggregateOutputType = {
    id: string | null
    title: string | null
    date: Date | null
    isActive: boolean | null
  }

  export type ElectionMaxAggregateOutputType = {
    id: string | null
    title: string | null
    date: Date | null
    isActive: boolean | null
  }

  export type ElectionCountAggregateOutputType = {
    id: number
    title: number
    date: number
    isActive: number
    _all: number
  }


  export type ElectionMinAggregateInputType = {
    id?: true
    title?: true
    date?: true
    isActive?: true
  }

  export type ElectionMaxAggregateInputType = {
    id?: true
    title?: true
    date?: true
    isActive?: true
  }

  export type ElectionCountAggregateInputType = {
    id?: true
    title?: true
    date?: true
    isActive?: true
    _all?: true
  }

  export type ElectionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Election to aggregate.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Elections
    **/
    _count?: true | ElectionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ElectionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ElectionMaxAggregateInputType
  }

  export type GetElectionAggregateType<T extends ElectionAggregateArgs> = {
        [P in keyof T & keyof AggregateElection]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateElection[P]>
      : GetScalarType<T[P], AggregateElection[P]>
  }




  export type ElectionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ElectionWhereInput
    orderBy?: ElectionOrderByWithAggregationInput | ElectionOrderByWithAggregationInput[]
    by: ElectionScalarFieldEnum[] | ElectionScalarFieldEnum
    having?: ElectionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ElectionCountAggregateInputType | true
    _min?: ElectionMinAggregateInputType
    _max?: ElectionMaxAggregateInputType
  }

  export type ElectionGroupByOutputType = {
    id: string
    title: string
    date: Date
    isActive: boolean
    _count: ElectionCountAggregateOutputType | null
    _min: ElectionMinAggregateOutputType | null
    _max: ElectionMaxAggregateOutputType | null
  }

  type GetElectionGroupByPayload<T extends ElectionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ElectionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ElectionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ElectionGroupByOutputType[P]>
            : GetScalarType<T[P], ElectionGroupByOutputType[P]>
        }
      >
    >


  export type ElectionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    date?: boolean
    isActive?: boolean
    results?: boolean | Election$resultsArgs<ExtArgs>
    transmissions?: boolean | Election$transmissionsArgs<ExtArgs>
    candidates?: boolean | Election$candidatesArgs<ExtArgs>
    _count?: boolean | ElectionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["election"]>

  export type ElectionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    date?: boolean
    isActive?: boolean
  }, ExtArgs["result"]["election"]>

  export type ElectionSelectScalar = {
    id?: boolean
    title?: boolean
    date?: boolean
    isActive?: boolean
  }

  export type ElectionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    results?: boolean | Election$resultsArgs<ExtArgs>
    transmissions?: boolean | Election$transmissionsArgs<ExtArgs>
    candidates?: boolean | Election$candidatesArgs<ExtArgs>
    _count?: boolean | ElectionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type ElectionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $ElectionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Election"
    objects: {
      results: Prisma.$VotingResultPayload<ExtArgs>[]
      transmissions: Prisma.$TransmissionReportPayload<ExtArgs>[]
      candidates: Prisma.$CandidatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      title: string
      date: Date
      isActive: boolean
    }, ExtArgs["result"]["election"]>
    composites: {}
  }

  type ElectionGetPayload<S extends boolean | null | undefined | ElectionDefaultArgs> = $Result.GetResult<Prisma.$ElectionPayload, S>

  type ElectionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<ElectionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: ElectionCountAggregateInputType | true
    }

  export interface ElectionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Election'], meta: { name: 'Election' } }
    /**
     * Find zero or one Election that matches the filter.
     * @param {ElectionFindUniqueArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ElectionFindUniqueArgs>(args: SelectSubset<T, ElectionFindUniqueArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Election that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {ElectionFindUniqueOrThrowArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ElectionFindUniqueOrThrowArgs>(args: SelectSubset<T, ElectionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Election that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindFirstArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ElectionFindFirstArgs>(args?: SelectSubset<T, ElectionFindFirstArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Election that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindFirstOrThrowArgs} args - Arguments to find a Election
     * @example
     * // Get one Election
     * const election = await prisma.election.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ElectionFindFirstOrThrowArgs>(args?: SelectSubset<T, ElectionFindFirstOrThrowArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Elections that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Elections
     * const elections = await prisma.election.findMany()
     * 
     * // Get first 10 Elections
     * const elections = await prisma.election.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const electionWithIdOnly = await prisma.election.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ElectionFindManyArgs>(args?: SelectSubset<T, ElectionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Election.
     * @param {ElectionCreateArgs} args - Arguments to create a Election.
     * @example
     * // Create one Election
     * const Election = await prisma.election.create({
     *   data: {
     *     // ... data to create a Election
     *   }
     * })
     * 
     */
    create<T extends ElectionCreateArgs>(args: SelectSubset<T, ElectionCreateArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Elections.
     * @param {ElectionCreateManyArgs} args - Arguments to create many Elections.
     * @example
     * // Create many Elections
     * const election = await prisma.election.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ElectionCreateManyArgs>(args?: SelectSubset<T, ElectionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Elections and returns the data saved in the database.
     * @param {ElectionCreateManyAndReturnArgs} args - Arguments to create many Elections.
     * @example
     * // Create many Elections
     * const election = await prisma.election.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Elections and only return the `id`
     * const electionWithIdOnly = await prisma.election.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends ElectionCreateManyAndReturnArgs>(args?: SelectSubset<T, ElectionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Election.
     * @param {ElectionDeleteArgs} args - Arguments to delete one Election.
     * @example
     * // Delete one Election
     * const Election = await prisma.election.delete({
     *   where: {
     *     // ... filter to delete one Election
     *   }
     * })
     * 
     */
    delete<T extends ElectionDeleteArgs>(args: SelectSubset<T, ElectionDeleteArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Election.
     * @param {ElectionUpdateArgs} args - Arguments to update one Election.
     * @example
     * // Update one Election
     * const election = await prisma.election.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ElectionUpdateArgs>(args: SelectSubset<T, ElectionUpdateArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Elections.
     * @param {ElectionDeleteManyArgs} args - Arguments to filter Elections to delete.
     * @example
     * // Delete a few Elections
     * const { count } = await prisma.election.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ElectionDeleteManyArgs>(args?: SelectSubset<T, ElectionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Elections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Elections
     * const election = await prisma.election.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ElectionUpdateManyArgs>(args: SelectSubset<T, ElectionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Election.
     * @param {ElectionUpsertArgs} args - Arguments to update or create a Election.
     * @example
     * // Update or create a Election
     * const election = await prisma.election.upsert({
     *   create: {
     *     // ... data to create a Election
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Election we want to update
     *   }
     * })
     */
    upsert<T extends ElectionUpsertArgs>(args: SelectSubset<T, ElectionUpsertArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Elections.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionCountArgs} args - Arguments to filter Elections to count.
     * @example
     * // Count the number of Elections
     * const count = await prisma.election.count({
     *   where: {
     *     // ... the filter for the Elections we want to count
     *   }
     * })
    **/
    count<T extends ElectionCountArgs>(
      args?: Subset<T, ElectionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ElectionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Election.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ElectionAggregateArgs>(args: Subset<T, ElectionAggregateArgs>): Prisma.PrismaPromise<GetElectionAggregateType<T>>

    /**
     * Group by Election.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ElectionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ElectionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ElectionGroupByArgs['orderBy'] }
        : { orderBy?: ElectionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ElectionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetElectionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Election model
   */
  readonly fields: ElectionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Election.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ElectionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    results<T extends Election$resultsArgs<ExtArgs> = {}>(args?: Subset<T, Election$resultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findMany"> | Null>
    transmissions<T extends Election$transmissionsArgs<ExtArgs> = {}>(args?: Subset<T, Election$transmissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findMany"> | Null>
    candidates<T extends Election$candidatesArgs<ExtArgs> = {}>(args?: Subset<T, Election$candidatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Election model
   */ 
  interface ElectionFieldRefs {
    readonly id: FieldRef<"Election", 'String'>
    readonly title: FieldRef<"Election", 'String'>
    readonly date: FieldRef<"Election", 'DateTime'>
    readonly isActive: FieldRef<"Election", 'Boolean'>
  }
    

  // Custom InputTypes
  /**
   * Election findUnique
   */
  export type ElectionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election findUniqueOrThrow
   */
  export type ElectionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election findFirst
   */
  export type ElectionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Elections.
     */
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election findFirstOrThrow
   */
  export type ElectionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Election to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Elections.
     */
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election findMany
   */
  export type ElectionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter, which Elections to fetch.
     */
    where?: ElectionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Elections to fetch.
     */
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Elections.
     */
    cursor?: ElectionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Elections from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Elections.
     */
    skip?: number
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Election create
   */
  export type ElectionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The data needed to create a Election.
     */
    data: XOR<ElectionCreateInput, ElectionUncheckedCreateInput>
  }

  /**
   * Election createMany
   */
  export type ElectionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Elections.
     */
    data: ElectionCreateManyInput | ElectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Election createManyAndReturn
   */
  export type ElectionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Elections.
     */
    data: ElectionCreateManyInput | ElectionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Election update
   */
  export type ElectionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The data needed to update a Election.
     */
    data: XOR<ElectionUpdateInput, ElectionUncheckedUpdateInput>
    /**
     * Choose, which Election to update.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election updateMany
   */
  export type ElectionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Elections.
     */
    data: XOR<ElectionUpdateManyMutationInput, ElectionUncheckedUpdateManyInput>
    /**
     * Filter which Elections to update
     */
    where?: ElectionWhereInput
  }

  /**
   * Election upsert
   */
  export type ElectionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * The filter to search for the Election to update in case it exists.
     */
    where: ElectionWhereUniqueInput
    /**
     * In case the Election found by the `where` argument doesn't exist, create a new Election with this data.
     */
    create: XOR<ElectionCreateInput, ElectionUncheckedCreateInput>
    /**
     * In case the Election was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ElectionUpdateInput, ElectionUncheckedUpdateInput>
  }

  /**
   * Election delete
   */
  export type ElectionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    /**
     * Filter which Election to delete.
     */
    where: ElectionWhereUniqueInput
  }

  /**
   * Election deleteMany
   */
  export type ElectionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Elections to delete
     */
    where?: ElectionWhereInput
  }

  /**
   * Election.results
   */
  export type Election$resultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    where?: VotingResultWhereInput
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    cursor?: VotingResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * Election.transmissions
   */
  export type Election$transmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    where?: TransmissionReportWhereInput
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    cursor?: TransmissionReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransmissionReportScalarFieldEnum | TransmissionReportScalarFieldEnum[]
  }

  /**
   * Election.candidates
   */
  export type Election$candidatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    where?: CandidateWhereInput
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    cursor?: CandidateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Election without action
   */
  export type ElectionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
  }


  /**
   * Model VotingMachine
   */

  export type AggregateVotingMachine = {
    _count: VotingMachineCountAggregateOutputType | null
    _min: VotingMachineMinAggregateOutputType | null
    _max: VotingMachineMaxAggregateOutputType | null
  }

  export type VotingMachineMinAggregateOutputType = {
    id: string | null
    fingerprint: string | null
    createdAt: Date | null
    tableId: string | null
  }

  export type VotingMachineMaxAggregateOutputType = {
    id: string | null
    fingerprint: string | null
    createdAt: Date | null
    tableId: string | null
  }

  export type VotingMachineCountAggregateOutputType = {
    id: number
    fingerprint: number
    createdAt: number
    tableId: number
    _all: number
  }


  export type VotingMachineMinAggregateInputType = {
    id?: true
    fingerprint?: true
    createdAt?: true
    tableId?: true
  }

  export type VotingMachineMaxAggregateInputType = {
    id?: true
    fingerprint?: true
    createdAt?: true
    tableId?: true
  }

  export type VotingMachineCountAggregateInputType = {
    id?: true
    fingerprint?: true
    createdAt?: true
    tableId?: true
    _all?: true
  }

  export type VotingMachineAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingMachine to aggregate.
     */
    where?: VotingMachineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMachines to fetch.
     */
    orderBy?: VotingMachineOrderByWithRelationInput | VotingMachineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingMachineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMachines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMachines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingMachines
    **/
    _count?: true | VotingMachineCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingMachineMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingMachineMaxAggregateInputType
  }

  export type GetVotingMachineAggregateType<T extends VotingMachineAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingMachine]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingMachine[P]>
      : GetScalarType<T[P], AggregateVotingMachine[P]>
  }




  export type VotingMachineGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingMachineWhereInput
    orderBy?: VotingMachineOrderByWithAggregationInput | VotingMachineOrderByWithAggregationInput[]
    by: VotingMachineScalarFieldEnum[] | VotingMachineScalarFieldEnum
    having?: VotingMachineScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingMachineCountAggregateInputType | true
    _min?: VotingMachineMinAggregateInputType
    _max?: VotingMachineMaxAggregateInputType
  }

  export type VotingMachineGroupByOutputType = {
    id: string
    fingerprint: string
    createdAt: Date
    tableId: string
    _count: VotingMachineCountAggregateOutputType | null
    _min: VotingMachineMinAggregateOutputType | null
    _max: VotingMachineMaxAggregateOutputType | null
  }

  type GetVotingMachineGroupByPayload<T extends VotingMachineGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingMachineGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingMachineGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingMachineGroupByOutputType[P]>
            : GetScalarType<T[P], VotingMachineGroupByOutputType[P]>
        }
      >
    >


  export type VotingMachineSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fingerprint?: boolean
    createdAt?: boolean
    tableId?: boolean
    table?: boolean | VotingTableDefaultArgs<ExtArgs>
    votingResults?: boolean | VotingMachine$votingResultsArgs<ExtArgs>
    transmissions?: boolean | VotingMachine$transmissionsArgs<ExtArgs>
    _count?: boolean | VotingMachineCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingMachine"]>

  export type VotingMachineSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    fingerprint?: boolean
    createdAt?: boolean
    tableId?: boolean
    table?: boolean | VotingTableDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingMachine"]>

  export type VotingMachineSelectScalar = {
    id?: boolean
    fingerprint?: boolean
    createdAt?: boolean
    tableId?: boolean
  }

  export type VotingMachineInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    table?: boolean | VotingTableDefaultArgs<ExtArgs>
    votingResults?: boolean | VotingMachine$votingResultsArgs<ExtArgs>
    transmissions?: boolean | VotingMachine$transmissionsArgs<ExtArgs>
    _count?: boolean | VotingMachineCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VotingMachineIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    table?: boolean | VotingTableDefaultArgs<ExtArgs>
  }

  export type $VotingMachinePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingMachine"
    objects: {
      table: Prisma.$VotingTablePayload<ExtArgs>
      votingResults: Prisma.$VotingResultPayload<ExtArgs>[]
      transmissions: Prisma.$TransmissionReportPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      fingerprint: string
      createdAt: Date
      tableId: string
    }, ExtArgs["result"]["votingMachine"]>
    composites: {}
  }

  type VotingMachineGetPayload<S extends boolean | null | undefined | VotingMachineDefaultArgs> = $Result.GetResult<Prisma.$VotingMachinePayload, S>

  type VotingMachineCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingMachineFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingMachineCountAggregateInputType | true
    }

  export interface VotingMachineDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingMachine'], meta: { name: 'VotingMachine' } }
    /**
     * Find zero or one VotingMachine that matches the filter.
     * @param {VotingMachineFindUniqueArgs} args - Arguments to find a VotingMachine
     * @example
     * // Get one VotingMachine
     * const votingMachine = await prisma.votingMachine.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingMachineFindUniqueArgs>(args: SelectSubset<T, VotingMachineFindUniqueArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingMachine that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingMachineFindUniqueOrThrowArgs} args - Arguments to find a VotingMachine
     * @example
     * // Get one VotingMachine
     * const votingMachine = await prisma.votingMachine.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingMachineFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingMachineFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingMachine that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineFindFirstArgs} args - Arguments to find a VotingMachine
     * @example
     * // Get one VotingMachine
     * const votingMachine = await prisma.votingMachine.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingMachineFindFirstArgs>(args?: SelectSubset<T, VotingMachineFindFirstArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingMachine that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineFindFirstOrThrowArgs} args - Arguments to find a VotingMachine
     * @example
     * // Get one VotingMachine
     * const votingMachine = await prisma.votingMachine.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingMachineFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingMachineFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingMachines that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingMachines
     * const votingMachines = await prisma.votingMachine.findMany()
     * 
     * // Get first 10 VotingMachines
     * const votingMachines = await prisma.votingMachine.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingMachineWithIdOnly = await prisma.votingMachine.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingMachineFindManyArgs>(args?: SelectSubset<T, VotingMachineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingMachine.
     * @param {VotingMachineCreateArgs} args - Arguments to create a VotingMachine.
     * @example
     * // Create one VotingMachine
     * const VotingMachine = await prisma.votingMachine.create({
     *   data: {
     *     // ... data to create a VotingMachine
     *   }
     * })
     * 
     */
    create<T extends VotingMachineCreateArgs>(args: SelectSubset<T, VotingMachineCreateArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingMachines.
     * @param {VotingMachineCreateManyArgs} args - Arguments to create many VotingMachines.
     * @example
     * // Create many VotingMachines
     * const votingMachine = await prisma.votingMachine.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingMachineCreateManyArgs>(args?: SelectSubset<T, VotingMachineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingMachines and returns the data saved in the database.
     * @param {VotingMachineCreateManyAndReturnArgs} args - Arguments to create many VotingMachines.
     * @example
     * // Create many VotingMachines
     * const votingMachine = await prisma.votingMachine.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingMachines and only return the `id`
     * const votingMachineWithIdOnly = await prisma.votingMachine.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingMachineCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingMachineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingMachine.
     * @param {VotingMachineDeleteArgs} args - Arguments to delete one VotingMachine.
     * @example
     * // Delete one VotingMachine
     * const VotingMachine = await prisma.votingMachine.delete({
     *   where: {
     *     // ... filter to delete one VotingMachine
     *   }
     * })
     * 
     */
    delete<T extends VotingMachineDeleteArgs>(args: SelectSubset<T, VotingMachineDeleteArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingMachine.
     * @param {VotingMachineUpdateArgs} args - Arguments to update one VotingMachine.
     * @example
     * // Update one VotingMachine
     * const votingMachine = await prisma.votingMachine.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingMachineUpdateArgs>(args: SelectSubset<T, VotingMachineUpdateArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingMachines.
     * @param {VotingMachineDeleteManyArgs} args - Arguments to filter VotingMachines to delete.
     * @example
     * // Delete a few VotingMachines
     * const { count } = await prisma.votingMachine.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingMachineDeleteManyArgs>(args?: SelectSubset<T, VotingMachineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingMachines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingMachines
     * const votingMachine = await prisma.votingMachine.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingMachineUpdateManyArgs>(args: SelectSubset<T, VotingMachineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingMachine.
     * @param {VotingMachineUpsertArgs} args - Arguments to update or create a VotingMachine.
     * @example
     * // Update or create a VotingMachine
     * const votingMachine = await prisma.votingMachine.upsert({
     *   create: {
     *     // ... data to create a VotingMachine
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingMachine we want to update
     *   }
     * })
     */
    upsert<T extends VotingMachineUpsertArgs>(args: SelectSubset<T, VotingMachineUpsertArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingMachines.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineCountArgs} args - Arguments to filter VotingMachines to count.
     * @example
     * // Count the number of VotingMachines
     * const count = await prisma.votingMachine.count({
     *   where: {
     *     // ... the filter for the VotingMachines we want to count
     *   }
     * })
    **/
    count<T extends VotingMachineCountArgs>(
      args?: Subset<T, VotingMachineCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingMachineCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingMachine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingMachineAggregateArgs>(args: Subset<T, VotingMachineAggregateArgs>): Prisma.PrismaPromise<GetVotingMachineAggregateType<T>>

    /**
     * Group by VotingMachine.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMachineGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingMachineGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingMachineGroupByArgs['orderBy'] }
        : { orderBy?: VotingMachineGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingMachineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingMachineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingMachine model
   */
  readonly fields: VotingMachineFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingMachine.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingMachineClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    table<T extends VotingTableDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingTableDefaultArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    votingResults<T extends VotingMachine$votingResultsArgs<ExtArgs> = {}>(args?: Subset<T, VotingMachine$votingResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findMany"> | Null>
    transmissions<T extends VotingMachine$transmissionsArgs<ExtArgs> = {}>(args?: Subset<T, VotingMachine$transmissionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingMachine model
   */ 
  interface VotingMachineFieldRefs {
    readonly id: FieldRef<"VotingMachine", 'String'>
    readonly fingerprint: FieldRef<"VotingMachine", 'String'>
    readonly createdAt: FieldRef<"VotingMachine", 'DateTime'>
    readonly tableId: FieldRef<"VotingMachine", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VotingMachine findUnique
   */
  export type VotingMachineFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter, which VotingMachine to fetch.
     */
    where: VotingMachineWhereUniqueInput
  }

  /**
   * VotingMachine findUniqueOrThrow
   */
  export type VotingMachineFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter, which VotingMachine to fetch.
     */
    where: VotingMachineWhereUniqueInput
  }

  /**
   * VotingMachine findFirst
   */
  export type VotingMachineFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter, which VotingMachine to fetch.
     */
    where?: VotingMachineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMachines to fetch.
     */
    orderBy?: VotingMachineOrderByWithRelationInput | VotingMachineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingMachines.
     */
    cursor?: VotingMachineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMachines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMachines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingMachines.
     */
    distinct?: VotingMachineScalarFieldEnum | VotingMachineScalarFieldEnum[]
  }

  /**
   * VotingMachine findFirstOrThrow
   */
  export type VotingMachineFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter, which VotingMachine to fetch.
     */
    where?: VotingMachineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMachines to fetch.
     */
    orderBy?: VotingMachineOrderByWithRelationInput | VotingMachineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingMachines.
     */
    cursor?: VotingMachineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMachines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMachines.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingMachines.
     */
    distinct?: VotingMachineScalarFieldEnum | VotingMachineScalarFieldEnum[]
  }

  /**
   * VotingMachine findMany
   */
  export type VotingMachineFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter, which VotingMachines to fetch.
     */
    where?: VotingMachineWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMachines to fetch.
     */
    orderBy?: VotingMachineOrderByWithRelationInput | VotingMachineOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingMachines.
     */
    cursor?: VotingMachineWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMachines from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMachines.
     */
    skip?: number
    distinct?: VotingMachineScalarFieldEnum | VotingMachineScalarFieldEnum[]
  }

  /**
   * VotingMachine create
   */
  export type VotingMachineCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingMachine.
     */
    data: XOR<VotingMachineCreateInput, VotingMachineUncheckedCreateInput>
  }

  /**
   * VotingMachine createMany
   */
  export type VotingMachineCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingMachines.
     */
    data: VotingMachineCreateManyInput | VotingMachineCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingMachine createManyAndReturn
   */
  export type VotingMachineCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingMachines.
     */
    data: VotingMachineCreateManyInput | VotingMachineCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VotingMachine update
   */
  export type VotingMachineUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingMachine.
     */
    data: XOR<VotingMachineUpdateInput, VotingMachineUncheckedUpdateInput>
    /**
     * Choose, which VotingMachine to update.
     */
    where: VotingMachineWhereUniqueInput
  }

  /**
   * VotingMachine updateMany
   */
  export type VotingMachineUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingMachines.
     */
    data: XOR<VotingMachineUpdateManyMutationInput, VotingMachineUncheckedUpdateManyInput>
    /**
     * Filter which VotingMachines to update
     */
    where?: VotingMachineWhereInput
  }

  /**
   * VotingMachine upsert
   */
  export type VotingMachineUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingMachine to update in case it exists.
     */
    where: VotingMachineWhereUniqueInput
    /**
     * In case the VotingMachine found by the `where` argument doesn't exist, create a new VotingMachine with this data.
     */
    create: XOR<VotingMachineCreateInput, VotingMachineUncheckedCreateInput>
    /**
     * In case the VotingMachine was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingMachineUpdateInput, VotingMachineUncheckedUpdateInput>
  }

  /**
   * VotingMachine delete
   */
  export type VotingMachineDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    /**
     * Filter which VotingMachine to delete.
     */
    where: VotingMachineWhereUniqueInput
  }

  /**
   * VotingMachine deleteMany
   */
  export type VotingMachineDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingMachines to delete
     */
    where?: VotingMachineWhereInput
  }

  /**
   * VotingMachine.votingResults
   */
  export type VotingMachine$votingResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    where?: VotingResultWhereInput
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    cursor?: VotingResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * VotingMachine.transmissions
   */
  export type VotingMachine$transmissionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    where?: TransmissionReportWhereInput
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    cursor?: TransmissionReportWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TransmissionReportScalarFieldEnum | TransmissionReportScalarFieldEnum[]
  }

  /**
   * VotingMachine without action
   */
  export type VotingMachineDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
  }


  /**
   * Model VotingTable
   */

  export type AggregateVotingTable = {
    _count: VotingTableCountAggregateOutputType | null
    _min: VotingTableMinAggregateOutputType | null
    _max: VotingTableMaxAggregateOutputType | null
  }

  export type VotingTableMinAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    votingCenterId: string | null
  }

  export type VotingTableMaxAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    votingCenterId: string | null
  }

  export type VotingTableCountAggregateOutputType = {
    id: number
    description: number
    createdAt: number
    votingCenterId: number
    _all: number
  }


  export type VotingTableMinAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingCenterId?: true
  }

  export type VotingTableMaxAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingCenterId?: true
  }

  export type VotingTableCountAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingCenterId?: true
    _all?: true
  }

  export type VotingTableAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingTable to aggregate.
     */
    where?: VotingTableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingTables to fetch.
     */
    orderBy?: VotingTableOrderByWithRelationInput | VotingTableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingTableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingTables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingTables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingTables
    **/
    _count?: true | VotingTableCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingTableMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingTableMaxAggregateInputType
  }

  export type GetVotingTableAggregateType<T extends VotingTableAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingTable]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingTable[P]>
      : GetScalarType<T[P], AggregateVotingTable[P]>
  }




  export type VotingTableGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingTableWhereInput
    orderBy?: VotingTableOrderByWithAggregationInput | VotingTableOrderByWithAggregationInput[]
    by: VotingTableScalarFieldEnum[] | VotingTableScalarFieldEnum
    having?: VotingTableScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingTableCountAggregateInputType | true
    _min?: VotingTableMinAggregateInputType
    _max?: VotingTableMaxAggregateInputType
  }

  export type VotingTableGroupByOutputType = {
    id: string
    description: string
    createdAt: Date
    votingCenterId: string
    _count: VotingTableCountAggregateOutputType | null
    _min: VotingTableMinAggregateOutputType | null
    _max: VotingTableMaxAggregateOutputType | null
  }

  type GetVotingTableGroupByPayload<T extends VotingTableGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingTableGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingTableGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingTableGroupByOutputType[P]>
            : GetScalarType<T[P], VotingTableGroupByOutputType[P]>
        }
      >
    >


  export type VotingTableSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingCenterId?: boolean
    machine?: boolean | VotingTable$machineArgs<ExtArgs>
    votingCenter?: boolean | VotingCenterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingTable"]>

  export type VotingTableSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingCenterId?: boolean
    votingCenter?: boolean | VotingCenterDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingTable"]>

  export type VotingTableSelectScalar = {
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingCenterId?: boolean
  }

  export type VotingTableInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    machine?: boolean | VotingTable$machineArgs<ExtArgs>
    votingCenter?: boolean | VotingCenterDefaultArgs<ExtArgs>
  }
  export type VotingTableIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingCenter?: boolean | VotingCenterDefaultArgs<ExtArgs>
  }

  export type $VotingTablePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingTable"
    objects: {
      machine: Prisma.$VotingMachinePayload<ExtArgs> | null
      votingCenter: Prisma.$VotingCenterPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      createdAt: Date
      votingCenterId: string
    }, ExtArgs["result"]["votingTable"]>
    composites: {}
  }

  type VotingTableGetPayload<S extends boolean | null | undefined | VotingTableDefaultArgs> = $Result.GetResult<Prisma.$VotingTablePayload, S>

  type VotingTableCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingTableFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingTableCountAggregateInputType | true
    }

  export interface VotingTableDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingTable'], meta: { name: 'VotingTable' } }
    /**
     * Find zero or one VotingTable that matches the filter.
     * @param {VotingTableFindUniqueArgs} args - Arguments to find a VotingTable
     * @example
     * // Get one VotingTable
     * const votingTable = await prisma.votingTable.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingTableFindUniqueArgs>(args: SelectSubset<T, VotingTableFindUniqueArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingTable that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingTableFindUniqueOrThrowArgs} args - Arguments to find a VotingTable
     * @example
     * // Get one VotingTable
     * const votingTable = await prisma.votingTable.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingTableFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingTableFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingTable that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableFindFirstArgs} args - Arguments to find a VotingTable
     * @example
     * // Get one VotingTable
     * const votingTable = await prisma.votingTable.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingTableFindFirstArgs>(args?: SelectSubset<T, VotingTableFindFirstArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingTable that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableFindFirstOrThrowArgs} args - Arguments to find a VotingTable
     * @example
     * // Get one VotingTable
     * const votingTable = await prisma.votingTable.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingTableFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingTableFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingTables that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingTables
     * const votingTables = await prisma.votingTable.findMany()
     * 
     * // Get first 10 VotingTables
     * const votingTables = await prisma.votingTable.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingTableWithIdOnly = await prisma.votingTable.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingTableFindManyArgs>(args?: SelectSubset<T, VotingTableFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingTable.
     * @param {VotingTableCreateArgs} args - Arguments to create a VotingTable.
     * @example
     * // Create one VotingTable
     * const VotingTable = await prisma.votingTable.create({
     *   data: {
     *     // ... data to create a VotingTable
     *   }
     * })
     * 
     */
    create<T extends VotingTableCreateArgs>(args: SelectSubset<T, VotingTableCreateArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingTables.
     * @param {VotingTableCreateManyArgs} args - Arguments to create many VotingTables.
     * @example
     * // Create many VotingTables
     * const votingTable = await prisma.votingTable.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingTableCreateManyArgs>(args?: SelectSubset<T, VotingTableCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingTables and returns the data saved in the database.
     * @param {VotingTableCreateManyAndReturnArgs} args - Arguments to create many VotingTables.
     * @example
     * // Create many VotingTables
     * const votingTable = await prisma.votingTable.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingTables and only return the `id`
     * const votingTableWithIdOnly = await prisma.votingTable.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingTableCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingTableCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingTable.
     * @param {VotingTableDeleteArgs} args - Arguments to delete one VotingTable.
     * @example
     * // Delete one VotingTable
     * const VotingTable = await prisma.votingTable.delete({
     *   where: {
     *     // ... filter to delete one VotingTable
     *   }
     * })
     * 
     */
    delete<T extends VotingTableDeleteArgs>(args: SelectSubset<T, VotingTableDeleteArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingTable.
     * @param {VotingTableUpdateArgs} args - Arguments to update one VotingTable.
     * @example
     * // Update one VotingTable
     * const votingTable = await prisma.votingTable.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingTableUpdateArgs>(args: SelectSubset<T, VotingTableUpdateArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingTables.
     * @param {VotingTableDeleteManyArgs} args - Arguments to filter VotingTables to delete.
     * @example
     * // Delete a few VotingTables
     * const { count } = await prisma.votingTable.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingTableDeleteManyArgs>(args?: SelectSubset<T, VotingTableDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingTables.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingTables
     * const votingTable = await prisma.votingTable.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingTableUpdateManyArgs>(args: SelectSubset<T, VotingTableUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingTable.
     * @param {VotingTableUpsertArgs} args - Arguments to update or create a VotingTable.
     * @example
     * // Update or create a VotingTable
     * const votingTable = await prisma.votingTable.upsert({
     *   create: {
     *     // ... data to create a VotingTable
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingTable we want to update
     *   }
     * })
     */
    upsert<T extends VotingTableUpsertArgs>(args: SelectSubset<T, VotingTableUpsertArgs<ExtArgs>>): Prisma__VotingTableClient<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingTables.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableCountArgs} args - Arguments to filter VotingTables to count.
     * @example
     * // Count the number of VotingTables
     * const count = await prisma.votingTable.count({
     *   where: {
     *     // ... the filter for the VotingTables we want to count
     *   }
     * })
    **/
    count<T extends VotingTableCountArgs>(
      args?: Subset<T, VotingTableCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingTableCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingTable.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingTableAggregateArgs>(args: Subset<T, VotingTableAggregateArgs>): Prisma.PrismaPromise<GetVotingTableAggregateType<T>>

    /**
     * Group by VotingTable.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingTableGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingTableGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingTableGroupByArgs['orderBy'] }
        : { orderBy?: VotingTableGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingTableGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingTableGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingTable model
   */
  readonly fields: VotingTableFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingTable.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingTableClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    machine<T extends VotingTable$machineArgs<ExtArgs> = {}>(args?: Subset<T, VotingTable$machineArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    votingCenter<T extends VotingCenterDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingCenterDefaultArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingTable model
   */ 
  interface VotingTableFieldRefs {
    readonly id: FieldRef<"VotingTable", 'String'>
    readonly description: FieldRef<"VotingTable", 'String'>
    readonly createdAt: FieldRef<"VotingTable", 'DateTime'>
    readonly votingCenterId: FieldRef<"VotingTable", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VotingTable findUnique
   */
  export type VotingTableFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter, which VotingTable to fetch.
     */
    where: VotingTableWhereUniqueInput
  }

  /**
   * VotingTable findUniqueOrThrow
   */
  export type VotingTableFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter, which VotingTable to fetch.
     */
    where: VotingTableWhereUniqueInput
  }

  /**
   * VotingTable findFirst
   */
  export type VotingTableFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter, which VotingTable to fetch.
     */
    where?: VotingTableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingTables to fetch.
     */
    orderBy?: VotingTableOrderByWithRelationInput | VotingTableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingTables.
     */
    cursor?: VotingTableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingTables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingTables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingTables.
     */
    distinct?: VotingTableScalarFieldEnum | VotingTableScalarFieldEnum[]
  }

  /**
   * VotingTable findFirstOrThrow
   */
  export type VotingTableFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter, which VotingTable to fetch.
     */
    where?: VotingTableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingTables to fetch.
     */
    orderBy?: VotingTableOrderByWithRelationInput | VotingTableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingTables.
     */
    cursor?: VotingTableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingTables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingTables.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingTables.
     */
    distinct?: VotingTableScalarFieldEnum | VotingTableScalarFieldEnum[]
  }

  /**
   * VotingTable findMany
   */
  export type VotingTableFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter, which VotingTables to fetch.
     */
    where?: VotingTableWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingTables to fetch.
     */
    orderBy?: VotingTableOrderByWithRelationInput | VotingTableOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingTables.
     */
    cursor?: VotingTableWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingTables from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingTables.
     */
    skip?: number
    distinct?: VotingTableScalarFieldEnum | VotingTableScalarFieldEnum[]
  }

  /**
   * VotingTable create
   */
  export type VotingTableCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingTable.
     */
    data: XOR<VotingTableCreateInput, VotingTableUncheckedCreateInput>
  }

  /**
   * VotingTable createMany
   */
  export type VotingTableCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingTables.
     */
    data: VotingTableCreateManyInput | VotingTableCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingTable createManyAndReturn
   */
  export type VotingTableCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingTables.
     */
    data: VotingTableCreateManyInput | VotingTableCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VotingTable update
   */
  export type VotingTableUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingTable.
     */
    data: XOR<VotingTableUpdateInput, VotingTableUncheckedUpdateInput>
    /**
     * Choose, which VotingTable to update.
     */
    where: VotingTableWhereUniqueInput
  }

  /**
   * VotingTable updateMany
   */
  export type VotingTableUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingTables.
     */
    data: XOR<VotingTableUpdateManyMutationInput, VotingTableUncheckedUpdateManyInput>
    /**
     * Filter which VotingTables to update
     */
    where?: VotingTableWhereInput
  }

  /**
   * VotingTable upsert
   */
  export type VotingTableUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingTable to update in case it exists.
     */
    where: VotingTableWhereUniqueInput
    /**
     * In case the VotingTable found by the `where` argument doesn't exist, create a new VotingTable with this data.
     */
    create: XOR<VotingTableCreateInput, VotingTableUncheckedCreateInput>
    /**
     * In case the VotingTable was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingTableUpdateInput, VotingTableUncheckedUpdateInput>
  }

  /**
   * VotingTable delete
   */
  export type VotingTableDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    /**
     * Filter which VotingTable to delete.
     */
    where: VotingTableWhereUniqueInput
  }

  /**
   * VotingTable deleteMany
   */
  export type VotingTableDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingTables to delete
     */
    where?: VotingTableWhereInput
  }

  /**
   * VotingTable.machine
   */
  export type VotingTable$machineArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMachine
     */
    select?: VotingMachineSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMachineInclude<ExtArgs> | null
    where?: VotingMachineWhereInput
  }

  /**
   * VotingTable without action
   */
  export type VotingTableDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
  }


  /**
   * Model VotingCenter
   */

  export type AggregateVotingCenter = {
    _count: VotingCenterCountAggregateOutputType | null
    _min: VotingCenterMinAggregateOutputType | null
    _max: VotingCenterMaxAggregateOutputType | null
  }

  export type VotingCenterMinAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    municipalityId: string | null
  }

  export type VotingCenterMaxAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    municipalityId: string | null
  }

  export type VotingCenterCountAggregateOutputType = {
    id: number
    description: number
    createdAt: number
    municipalityId: number
    _all: number
  }


  export type VotingCenterMinAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    municipalityId?: true
  }

  export type VotingCenterMaxAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    municipalityId?: true
  }

  export type VotingCenterCountAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    municipalityId?: true
    _all?: true
  }

  export type VotingCenterAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingCenter to aggregate.
     */
    where?: VotingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingCenters to fetch.
     */
    orderBy?: VotingCenterOrderByWithRelationInput | VotingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingCenters
    **/
    _count?: true | VotingCenterCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingCenterMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingCenterMaxAggregateInputType
  }

  export type GetVotingCenterAggregateType<T extends VotingCenterAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingCenter]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingCenter[P]>
      : GetScalarType<T[P], AggregateVotingCenter[P]>
  }




  export type VotingCenterGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingCenterWhereInput
    orderBy?: VotingCenterOrderByWithAggregationInput | VotingCenterOrderByWithAggregationInput[]
    by: VotingCenterScalarFieldEnum[] | VotingCenterScalarFieldEnum
    having?: VotingCenterScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingCenterCountAggregateInputType | true
    _min?: VotingCenterMinAggregateInputType
    _max?: VotingCenterMaxAggregateInputType
  }

  export type VotingCenterGroupByOutputType = {
    id: string
    description: string
    createdAt: Date
    municipalityId: string
    _count: VotingCenterCountAggregateOutputType | null
    _min: VotingCenterMinAggregateOutputType | null
    _max: VotingCenterMaxAggregateOutputType | null
  }

  type GetVotingCenterGroupByPayload<T extends VotingCenterGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingCenterGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingCenterGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingCenterGroupByOutputType[P]>
            : GetScalarType<T[P], VotingCenterGroupByOutputType[P]>
        }
      >
    >


  export type VotingCenterSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    municipalityId?: boolean
    votingTables?: boolean | VotingCenter$votingTablesArgs<ExtArgs>
    municipality?: boolean | VotingMunicipalityDefaultArgs<ExtArgs>
    _count?: boolean | VotingCenterCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingCenter"]>

  export type VotingCenterSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    municipalityId?: boolean
    municipality?: boolean | VotingMunicipalityDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingCenter"]>

  export type VotingCenterSelectScalar = {
    id?: boolean
    description?: boolean
    createdAt?: boolean
    municipalityId?: boolean
  }

  export type VotingCenterInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingTables?: boolean | VotingCenter$votingTablesArgs<ExtArgs>
    municipality?: boolean | VotingMunicipalityDefaultArgs<ExtArgs>
    _count?: boolean | VotingCenterCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VotingCenterIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    municipality?: boolean | VotingMunicipalityDefaultArgs<ExtArgs>
  }

  export type $VotingCenterPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingCenter"
    objects: {
      votingTables: Prisma.$VotingTablePayload<ExtArgs>[]
      municipality: Prisma.$VotingMunicipalityPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      createdAt: Date
      municipalityId: string
    }, ExtArgs["result"]["votingCenter"]>
    composites: {}
  }

  type VotingCenterGetPayload<S extends boolean | null | undefined | VotingCenterDefaultArgs> = $Result.GetResult<Prisma.$VotingCenterPayload, S>

  type VotingCenterCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingCenterFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingCenterCountAggregateInputType | true
    }

  export interface VotingCenterDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingCenter'], meta: { name: 'VotingCenter' } }
    /**
     * Find zero or one VotingCenter that matches the filter.
     * @param {VotingCenterFindUniqueArgs} args - Arguments to find a VotingCenter
     * @example
     * // Get one VotingCenter
     * const votingCenter = await prisma.votingCenter.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingCenterFindUniqueArgs>(args: SelectSubset<T, VotingCenterFindUniqueArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingCenter that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingCenterFindUniqueOrThrowArgs} args - Arguments to find a VotingCenter
     * @example
     * // Get one VotingCenter
     * const votingCenter = await prisma.votingCenter.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingCenterFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingCenterFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingCenter that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterFindFirstArgs} args - Arguments to find a VotingCenter
     * @example
     * // Get one VotingCenter
     * const votingCenter = await prisma.votingCenter.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingCenterFindFirstArgs>(args?: SelectSubset<T, VotingCenterFindFirstArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingCenter that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterFindFirstOrThrowArgs} args - Arguments to find a VotingCenter
     * @example
     * // Get one VotingCenter
     * const votingCenter = await prisma.votingCenter.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingCenterFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingCenterFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingCenters that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingCenters
     * const votingCenters = await prisma.votingCenter.findMany()
     * 
     * // Get first 10 VotingCenters
     * const votingCenters = await prisma.votingCenter.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingCenterWithIdOnly = await prisma.votingCenter.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingCenterFindManyArgs>(args?: SelectSubset<T, VotingCenterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingCenter.
     * @param {VotingCenterCreateArgs} args - Arguments to create a VotingCenter.
     * @example
     * // Create one VotingCenter
     * const VotingCenter = await prisma.votingCenter.create({
     *   data: {
     *     // ... data to create a VotingCenter
     *   }
     * })
     * 
     */
    create<T extends VotingCenterCreateArgs>(args: SelectSubset<T, VotingCenterCreateArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingCenters.
     * @param {VotingCenterCreateManyArgs} args - Arguments to create many VotingCenters.
     * @example
     * // Create many VotingCenters
     * const votingCenter = await prisma.votingCenter.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingCenterCreateManyArgs>(args?: SelectSubset<T, VotingCenterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingCenters and returns the data saved in the database.
     * @param {VotingCenterCreateManyAndReturnArgs} args - Arguments to create many VotingCenters.
     * @example
     * // Create many VotingCenters
     * const votingCenter = await prisma.votingCenter.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingCenters and only return the `id`
     * const votingCenterWithIdOnly = await prisma.votingCenter.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingCenterCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingCenterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingCenter.
     * @param {VotingCenterDeleteArgs} args - Arguments to delete one VotingCenter.
     * @example
     * // Delete one VotingCenter
     * const VotingCenter = await prisma.votingCenter.delete({
     *   where: {
     *     // ... filter to delete one VotingCenter
     *   }
     * })
     * 
     */
    delete<T extends VotingCenterDeleteArgs>(args: SelectSubset<T, VotingCenterDeleteArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingCenter.
     * @param {VotingCenterUpdateArgs} args - Arguments to update one VotingCenter.
     * @example
     * // Update one VotingCenter
     * const votingCenter = await prisma.votingCenter.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingCenterUpdateArgs>(args: SelectSubset<T, VotingCenterUpdateArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingCenters.
     * @param {VotingCenterDeleteManyArgs} args - Arguments to filter VotingCenters to delete.
     * @example
     * // Delete a few VotingCenters
     * const { count } = await prisma.votingCenter.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingCenterDeleteManyArgs>(args?: SelectSubset<T, VotingCenterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingCenters
     * const votingCenter = await prisma.votingCenter.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingCenterUpdateManyArgs>(args: SelectSubset<T, VotingCenterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingCenter.
     * @param {VotingCenterUpsertArgs} args - Arguments to update or create a VotingCenter.
     * @example
     * // Update or create a VotingCenter
     * const votingCenter = await prisma.votingCenter.upsert({
     *   create: {
     *     // ... data to create a VotingCenter
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingCenter we want to update
     *   }
     * })
     */
    upsert<T extends VotingCenterUpsertArgs>(args: SelectSubset<T, VotingCenterUpsertArgs<ExtArgs>>): Prisma__VotingCenterClient<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingCenters.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterCountArgs} args - Arguments to filter VotingCenters to count.
     * @example
     * // Count the number of VotingCenters
     * const count = await prisma.votingCenter.count({
     *   where: {
     *     // ... the filter for the VotingCenters we want to count
     *   }
     * })
    **/
    count<T extends VotingCenterCountArgs>(
      args?: Subset<T, VotingCenterCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingCenterCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingCenterAggregateArgs>(args: Subset<T, VotingCenterAggregateArgs>): Prisma.PrismaPromise<GetVotingCenterAggregateType<T>>

    /**
     * Group by VotingCenter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingCenterGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingCenterGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingCenterGroupByArgs['orderBy'] }
        : { orderBy?: VotingCenterGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingCenterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingCenterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingCenter model
   */
  readonly fields: VotingCenterFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingCenter.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingCenterClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    votingTables<T extends VotingCenter$votingTablesArgs<ExtArgs> = {}>(args?: Subset<T, VotingCenter$votingTablesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingTablePayload<ExtArgs>, T, "findMany"> | Null>
    municipality<T extends VotingMunicipalityDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingMunicipalityDefaultArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingCenter model
   */ 
  interface VotingCenterFieldRefs {
    readonly id: FieldRef<"VotingCenter", 'String'>
    readonly description: FieldRef<"VotingCenter", 'String'>
    readonly createdAt: FieldRef<"VotingCenter", 'DateTime'>
    readonly municipalityId: FieldRef<"VotingCenter", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VotingCenter findUnique
   */
  export type VotingCenterFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter, which VotingCenter to fetch.
     */
    where: VotingCenterWhereUniqueInput
  }

  /**
   * VotingCenter findUniqueOrThrow
   */
  export type VotingCenterFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter, which VotingCenter to fetch.
     */
    where: VotingCenterWhereUniqueInput
  }

  /**
   * VotingCenter findFirst
   */
  export type VotingCenterFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter, which VotingCenter to fetch.
     */
    where?: VotingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingCenters to fetch.
     */
    orderBy?: VotingCenterOrderByWithRelationInput | VotingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingCenters.
     */
    cursor?: VotingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingCenters.
     */
    distinct?: VotingCenterScalarFieldEnum | VotingCenterScalarFieldEnum[]
  }

  /**
   * VotingCenter findFirstOrThrow
   */
  export type VotingCenterFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter, which VotingCenter to fetch.
     */
    where?: VotingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingCenters to fetch.
     */
    orderBy?: VotingCenterOrderByWithRelationInput | VotingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingCenters.
     */
    cursor?: VotingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingCenters.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingCenters.
     */
    distinct?: VotingCenterScalarFieldEnum | VotingCenterScalarFieldEnum[]
  }

  /**
   * VotingCenter findMany
   */
  export type VotingCenterFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter, which VotingCenters to fetch.
     */
    where?: VotingCenterWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingCenters to fetch.
     */
    orderBy?: VotingCenterOrderByWithRelationInput | VotingCenterOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingCenters.
     */
    cursor?: VotingCenterWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingCenters from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingCenters.
     */
    skip?: number
    distinct?: VotingCenterScalarFieldEnum | VotingCenterScalarFieldEnum[]
  }

  /**
   * VotingCenter create
   */
  export type VotingCenterCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingCenter.
     */
    data: XOR<VotingCenterCreateInput, VotingCenterUncheckedCreateInput>
  }

  /**
   * VotingCenter createMany
   */
  export type VotingCenterCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingCenters.
     */
    data: VotingCenterCreateManyInput | VotingCenterCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingCenter createManyAndReturn
   */
  export type VotingCenterCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingCenters.
     */
    data: VotingCenterCreateManyInput | VotingCenterCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VotingCenter update
   */
  export type VotingCenterUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingCenter.
     */
    data: XOR<VotingCenterUpdateInput, VotingCenterUncheckedUpdateInput>
    /**
     * Choose, which VotingCenter to update.
     */
    where: VotingCenterWhereUniqueInput
  }

  /**
   * VotingCenter updateMany
   */
  export type VotingCenterUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingCenters.
     */
    data: XOR<VotingCenterUpdateManyMutationInput, VotingCenterUncheckedUpdateManyInput>
    /**
     * Filter which VotingCenters to update
     */
    where?: VotingCenterWhereInput
  }

  /**
   * VotingCenter upsert
   */
  export type VotingCenterUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingCenter to update in case it exists.
     */
    where: VotingCenterWhereUniqueInput
    /**
     * In case the VotingCenter found by the `where` argument doesn't exist, create a new VotingCenter with this data.
     */
    create: XOR<VotingCenterCreateInput, VotingCenterUncheckedCreateInput>
    /**
     * In case the VotingCenter was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingCenterUpdateInput, VotingCenterUncheckedUpdateInput>
  }

  /**
   * VotingCenter delete
   */
  export type VotingCenterDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    /**
     * Filter which VotingCenter to delete.
     */
    where: VotingCenterWhereUniqueInput
  }

  /**
   * VotingCenter deleteMany
   */
  export type VotingCenterDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingCenters to delete
     */
    where?: VotingCenterWhereInput
  }

  /**
   * VotingCenter.votingTables
   */
  export type VotingCenter$votingTablesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingTable
     */
    select?: VotingTableSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingTableInclude<ExtArgs> | null
    where?: VotingTableWhereInput
    orderBy?: VotingTableOrderByWithRelationInput | VotingTableOrderByWithRelationInput[]
    cursor?: VotingTableWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingTableScalarFieldEnum | VotingTableScalarFieldEnum[]
  }

  /**
   * VotingCenter without action
   */
  export type VotingCenterDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
  }


  /**
   * Model VotingMunicipality
   */

  export type AggregateVotingMunicipality = {
    _count: VotingMunicipalityCountAggregateOutputType | null
    _min: VotingMunicipalityMinAggregateOutputType | null
    _max: VotingMunicipalityMaxAggregateOutputType | null
  }

  export type VotingMunicipalityMinAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    votingStateId: string | null
  }

  export type VotingMunicipalityMaxAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
    votingStateId: string | null
  }

  export type VotingMunicipalityCountAggregateOutputType = {
    id: number
    description: number
    createdAt: number
    votingStateId: number
    _all: number
  }


  export type VotingMunicipalityMinAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingStateId?: true
  }

  export type VotingMunicipalityMaxAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingStateId?: true
  }

  export type VotingMunicipalityCountAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    votingStateId?: true
    _all?: true
  }

  export type VotingMunicipalityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingMunicipality to aggregate.
     */
    where?: VotingMunicipalityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMunicipalities to fetch.
     */
    orderBy?: VotingMunicipalityOrderByWithRelationInput | VotingMunicipalityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingMunicipalityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMunicipalities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMunicipalities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingMunicipalities
    **/
    _count?: true | VotingMunicipalityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingMunicipalityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingMunicipalityMaxAggregateInputType
  }

  export type GetVotingMunicipalityAggregateType<T extends VotingMunicipalityAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingMunicipality]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingMunicipality[P]>
      : GetScalarType<T[P], AggregateVotingMunicipality[P]>
  }




  export type VotingMunicipalityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingMunicipalityWhereInput
    orderBy?: VotingMunicipalityOrderByWithAggregationInput | VotingMunicipalityOrderByWithAggregationInput[]
    by: VotingMunicipalityScalarFieldEnum[] | VotingMunicipalityScalarFieldEnum
    having?: VotingMunicipalityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingMunicipalityCountAggregateInputType | true
    _min?: VotingMunicipalityMinAggregateInputType
    _max?: VotingMunicipalityMaxAggregateInputType
  }

  export type VotingMunicipalityGroupByOutputType = {
    id: string
    description: string
    createdAt: Date
    votingStateId: string
    _count: VotingMunicipalityCountAggregateOutputType | null
    _min: VotingMunicipalityMinAggregateOutputType | null
    _max: VotingMunicipalityMaxAggregateOutputType | null
  }

  type GetVotingMunicipalityGroupByPayload<T extends VotingMunicipalityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingMunicipalityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingMunicipalityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingMunicipalityGroupByOutputType[P]>
            : GetScalarType<T[P], VotingMunicipalityGroupByOutputType[P]>
        }
      >
    >


  export type VotingMunicipalitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingStateId?: boolean
    votingCenters?: boolean | VotingMunicipality$votingCentersArgs<ExtArgs>
    votingState?: boolean | VotingStateDefaultArgs<ExtArgs>
    _count?: boolean | VotingMunicipalityCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingMunicipality"]>

  export type VotingMunicipalitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingStateId?: boolean
    votingState?: boolean | VotingStateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingMunicipality"]>

  export type VotingMunicipalitySelectScalar = {
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingStateId?: boolean
  }

  export type VotingMunicipalityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingCenters?: boolean | VotingMunicipality$votingCentersArgs<ExtArgs>
    votingState?: boolean | VotingStateDefaultArgs<ExtArgs>
    _count?: boolean | VotingMunicipalityCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VotingMunicipalityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingState?: boolean | VotingStateDefaultArgs<ExtArgs>
  }

  export type $VotingMunicipalityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingMunicipality"
    objects: {
      votingCenters: Prisma.$VotingCenterPayload<ExtArgs>[]
      votingState: Prisma.$VotingStatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      createdAt: Date
      votingStateId: string
    }, ExtArgs["result"]["votingMunicipality"]>
    composites: {}
  }

  type VotingMunicipalityGetPayload<S extends boolean | null | undefined | VotingMunicipalityDefaultArgs> = $Result.GetResult<Prisma.$VotingMunicipalityPayload, S>

  type VotingMunicipalityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingMunicipalityFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingMunicipalityCountAggregateInputType | true
    }

  export interface VotingMunicipalityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingMunicipality'], meta: { name: 'VotingMunicipality' } }
    /**
     * Find zero or one VotingMunicipality that matches the filter.
     * @param {VotingMunicipalityFindUniqueArgs} args - Arguments to find a VotingMunicipality
     * @example
     * // Get one VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingMunicipalityFindUniqueArgs>(args: SelectSubset<T, VotingMunicipalityFindUniqueArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingMunicipality that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingMunicipalityFindUniqueOrThrowArgs} args - Arguments to find a VotingMunicipality
     * @example
     * // Get one VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingMunicipalityFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingMunicipalityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingMunicipality that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityFindFirstArgs} args - Arguments to find a VotingMunicipality
     * @example
     * // Get one VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingMunicipalityFindFirstArgs>(args?: SelectSubset<T, VotingMunicipalityFindFirstArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingMunicipality that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityFindFirstOrThrowArgs} args - Arguments to find a VotingMunicipality
     * @example
     * // Get one VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingMunicipalityFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingMunicipalityFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingMunicipalities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingMunicipalities
     * const votingMunicipalities = await prisma.votingMunicipality.findMany()
     * 
     * // Get first 10 VotingMunicipalities
     * const votingMunicipalities = await prisma.votingMunicipality.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingMunicipalityWithIdOnly = await prisma.votingMunicipality.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingMunicipalityFindManyArgs>(args?: SelectSubset<T, VotingMunicipalityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingMunicipality.
     * @param {VotingMunicipalityCreateArgs} args - Arguments to create a VotingMunicipality.
     * @example
     * // Create one VotingMunicipality
     * const VotingMunicipality = await prisma.votingMunicipality.create({
     *   data: {
     *     // ... data to create a VotingMunicipality
     *   }
     * })
     * 
     */
    create<T extends VotingMunicipalityCreateArgs>(args: SelectSubset<T, VotingMunicipalityCreateArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingMunicipalities.
     * @param {VotingMunicipalityCreateManyArgs} args - Arguments to create many VotingMunicipalities.
     * @example
     * // Create many VotingMunicipalities
     * const votingMunicipality = await prisma.votingMunicipality.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingMunicipalityCreateManyArgs>(args?: SelectSubset<T, VotingMunicipalityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingMunicipalities and returns the data saved in the database.
     * @param {VotingMunicipalityCreateManyAndReturnArgs} args - Arguments to create many VotingMunicipalities.
     * @example
     * // Create many VotingMunicipalities
     * const votingMunicipality = await prisma.votingMunicipality.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingMunicipalities and only return the `id`
     * const votingMunicipalityWithIdOnly = await prisma.votingMunicipality.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingMunicipalityCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingMunicipalityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingMunicipality.
     * @param {VotingMunicipalityDeleteArgs} args - Arguments to delete one VotingMunicipality.
     * @example
     * // Delete one VotingMunicipality
     * const VotingMunicipality = await prisma.votingMunicipality.delete({
     *   where: {
     *     // ... filter to delete one VotingMunicipality
     *   }
     * })
     * 
     */
    delete<T extends VotingMunicipalityDeleteArgs>(args: SelectSubset<T, VotingMunicipalityDeleteArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingMunicipality.
     * @param {VotingMunicipalityUpdateArgs} args - Arguments to update one VotingMunicipality.
     * @example
     * // Update one VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingMunicipalityUpdateArgs>(args: SelectSubset<T, VotingMunicipalityUpdateArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingMunicipalities.
     * @param {VotingMunicipalityDeleteManyArgs} args - Arguments to filter VotingMunicipalities to delete.
     * @example
     * // Delete a few VotingMunicipalities
     * const { count } = await prisma.votingMunicipality.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingMunicipalityDeleteManyArgs>(args?: SelectSubset<T, VotingMunicipalityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingMunicipalities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingMunicipalities
     * const votingMunicipality = await prisma.votingMunicipality.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingMunicipalityUpdateManyArgs>(args: SelectSubset<T, VotingMunicipalityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingMunicipality.
     * @param {VotingMunicipalityUpsertArgs} args - Arguments to update or create a VotingMunicipality.
     * @example
     * // Update or create a VotingMunicipality
     * const votingMunicipality = await prisma.votingMunicipality.upsert({
     *   create: {
     *     // ... data to create a VotingMunicipality
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingMunicipality we want to update
     *   }
     * })
     */
    upsert<T extends VotingMunicipalityUpsertArgs>(args: SelectSubset<T, VotingMunicipalityUpsertArgs<ExtArgs>>): Prisma__VotingMunicipalityClient<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingMunicipalities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityCountArgs} args - Arguments to filter VotingMunicipalities to count.
     * @example
     * // Count the number of VotingMunicipalities
     * const count = await prisma.votingMunicipality.count({
     *   where: {
     *     // ... the filter for the VotingMunicipalities we want to count
     *   }
     * })
    **/
    count<T extends VotingMunicipalityCountArgs>(
      args?: Subset<T, VotingMunicipalityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingMunicipalityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingMunicipality.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingMunicipalityAggregateArgs>(args: Subset<T, VotingMunicipalityAggregateArgs>): Prisma.PrismaPromise<GetVotingMunicipalityAggregateType<T>>

    /**
     * Group by VotingMunicipality.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingMunicipalityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingMunicipalityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingMunicipalityGroupByArgs['orderBy'] }
        : { orderBy?: VotingMunicipalityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingMunicipalityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingMunicipalityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingMunicipality model
   */
  readonly fields: VotingMunicipalityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingMunicipality.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingMunicipalityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    votingCenters<T extends VotingMunicipality$votingCentersArgs<ExtArgs> = {}>(args?: Subset<T, VotingMunicipality$votingCentersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingCenterPayload<ExtArgs>, T, "findMany"> | Null>
    votingState<T extends VotingStateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingStateDefaultArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingMunicipality model
   */ 
  interface VotingMunicipalityFieldRefs {
    readonly id: FieldRef<"VotingMunicipality", 'String'>
    readonly description: FieldRef<"VotingMunicipality", 'String'>
    readonly createdAt: FieldRef<"VotingMunicipality", 'DateTime'>
    readonly votingStateId: FieldRef<"VotingMunicipality", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VotingMunicipality findUnique
   */
  export type VotingMunicipalityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter, which VotingMunicipality to fetch.
     */
    where: VotingMunicipalityWhereUniqueInput
  }

  /**
   * VotingMunicipality findUniqueOrThrow
   */
  export type VotingMunicipalityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter, which VotingMunicipality to fetch.
     */
    where: VotingMunicipalityWhereUniqueInput
  }

  /**
   * VotingMunicipality findFirst
   */
  export type VotingMunicipalityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter, which VotingMunicipality to fetch.
     */
    where?: VotingMunicipalityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMunicipalities to fetch.
     */
    orderBy?: VotingMunicipalityOrderByWithRelationInput | VotingMunicipalityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingMunicipalities.
     */
    cursor?: VotingMunicipalityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMunicipalities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMunicipalities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingMunicipalities.
     */
    distinct?: VotingMunicipalityScalarFieldEnum | VotingMunicipalityScalarFieldEnum[]
  }

  /**
   * VotingMunicipality findFirstOrThrow
   */
  export type VotingMunicipalityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter, which VotingMunicipality to fetch.
     */
    where?: VotingMunicipalityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMunicipalities to fetch.
     */
    orderBy?: VotingMunicipalityOrderByWithRelationInput | VotingMunicipalityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingMunicipalities.
     */
    cursor?: VotingMunicipalityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMunicipalities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMunicipalities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingMunicipalities.
     */
    distinct?: VotingMunicipalityScalarFieldEnum | VotingMunicipalityScalarFieldEnum[]
  }

  /**
   * VotingMunicipality findMany
   */
  export type VotingMunicipalityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter, which VotingMunicipalities to fetch.
     */
    where?: VotingMunicipalityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingMunicipalities to fetch.
     */
    orderBy?: VotingMunicipalityOrderByWithRelationInput | VotingMunicipalityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingMunicipalities.
     */
    cursor?: VotingMunicipalityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingMunicipalities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingMunicipalities.
     */
    skip?: number
    distinct?: VotingMunicipalityScalarFieldEnum | VotingMunicipalityScalarFieldEnum[]
  }

  /**
   * VotingMunicipality create
   */
  export type VotingMunicipalityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingMunicipality.
     */
    data: XOR<VotingMunicipalityCreateInput, VotingMunicipalityUncheckedCreateInput>
  }

  /**
   * VotingMunicipality createMany
   */
  export type VotingMunicipalityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingMunicipalities.
     */
    data: VotingMunicipalityCreateManyInput | VotingMunicipalityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingMunicipality createManyAndReturn
   */
  export type VotingMunicipalityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingMunicipalities.
     */
    data: VotingMunicipalityCreateManyInput | VotingMunicipalityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VotingMunicipality update
   */
  export type VotingMunicipalityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingMunicipality.
     */
    data: XOR<VotingMunicipalityUpdateInput, VotingMunicipalityUncheckedUpdateInput>
    /**
     * Choose, which VotingMunicipality to update.
     */
    where: VotingMunicipalityWhereUniqueInput
  }

  /**
   * VotingMunicipality updateMany
   */
  export type VotingMunicipalityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingMunicipalities.
     */
    data: XOR<VotingMunicipalityUpdateManyMutationInput, VotingMunicipalityUncheckedUpdateManyInput>
    /**
     * Filter which VotingMunicipalities to update
     */
    where?: VotingMunicipalityWhereInput
  }

  /**
   * VotingMunicipality upsert
   */
  export type VotingMunicipalityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingMunicipality to update in case it exists.
     */
    where: VotingMunicipalityWhereUniqueInput
    /**
     * In case the VotingMunicipality found by the `where` argument doesn't exist, create a new VotingMunicipality with this data.
     */
    create: XOR<VotingMunicipalityCreateInput, VotingMunicipalityUncheckedCreateInput>
    /**
     * In case the VotingMunicipality was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingMunicipalityUpdateInput, VotingMunicipalityUncheckedUpdateInput>
  }

  /**
   * VotingMunicipality delete
   */
  export type VotingMunicipalityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    /**
     * Filter which VotingMunicipality to delete.
     */
    where: VotingMunicipalityWhereUniqueInput
  }

  /**
   * VotingMunicipality deleteMany
   */
  export type VotingMunicipalityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingMunicipalities to delete
     */
    where?: VotingMunicipalityWhereInput
  }

  /**
   * VotingMunicipality.votingCenters
   */
  export type VotingMunicipality$votingCentersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingCenter
     */
    select?: VotingCenterSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingCenterInclude<ExtArgs> | null
    where?: VotingCenterWhereInput
    orderBy?: VotingCenterOrderByWithRelationInput | VotingCenterOrderByWithRelationInput[]
    cursor?: VotingCenterWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingCenterScalarFieldEnum | VotingCenterScalarFieldEnum[]
  }

  /**
   * VotingMunicipality without action
   */
  export type VotingMunicipalityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
  }


  /**
   * Model VotingState
   */

  export type AggregateVotingState = {
    _count: VotingStateCountAggregateOutputType | null
    _min: VotingStateMinAggregateOutputType | null
    _max: VotingStateMaxAggregateOutputType | null
  }

  export type VotingStateMinAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
  }

  export type VotingStateMaxAggregateOutputType = {
    id: string | null
    description: string | null
    createdAt: Date | null
  }

  export type VotingStateCountAggregateOutputType = {
    id: number
    description: number
    createdAt: number
    _all: number
  }


  export type VotingStateMinAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
  }

  export type VotingStateMaxAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
  }

  export type VotingStateCountAggregateInputType = {
    id?: true
    description?: true
    createdAt?: true
    _all?: true
  }

  export type VotingStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingState to aggregate.
     */
    where?: VotingStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingStates to fetch.
     */
    orderBy?: VotingStateOrderByWithRelationInput | VotingStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingStates
    **/
    _count?: true | VotingStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingStateMaxAggregateInputType
  }

  export type GetVotingStateAggregateType<T extends VotingStateAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingState[P]>
      : GetScalarType<T[P], AggregateVotingState[P]>
  }




  export type VotingStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingStateWhereInput
    orderBy?: VotingStateOrderByWithAggregationInput | VotingStateOrderByWithAggregationInput[]
    by: VotingStateScalarFieldEnum[] | VotingStateScalarFieldEnum
    having?: VotingStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingStateCountAggregateInputType | true
    _min?: VotingStateMinAggregateInputType
    _max?: VotingStateMaxAggregateInputType
  }

  export type VotingStateGroupByOutputType = {
    id: string
    description: string
    createdAt: Date
    _count: VotingStateCountAggregateOutputType | null
    _min: VotingStateMinAggregateOutputType | null
    _max: VotingStateMaxAggregateOutputType | null
  }

  type GetVotingStateGroupByPayload<T extends VotingStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingStateGroupByOutputType[P]>
            : GetScalarType<T[P], VotingStateGroupByOutputType[P]>
        }
      >
    >


  export type VotingStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
    votingMunicipalities?: boolean | VotingState$votingMunicipalitiesArgs<ExtArgs>
    _count?: boolean | VotingStateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingState"]>

  export type VotingStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    description?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["votingState"]>

  export type VotingStateSelectScalar = {
    id?: boolean
    description?: boolean
    createdAt?: boolean
  }

  export type VotingStateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingMunicipalities?: boolean | VotingState$votingMunicipalitiesArgs<ExtArgs>
    _count?: boolean | VotingStateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type VotingStateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $VotingStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingState"
    objects: {
      votingMunicipalities: Prisma.$VotingMunicipalityPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      description: string
      createdAt: Date
    }, ExtArgs["result"]["votingState"]>
    composites: {}
  }

  type VotingStateGetPayload<S extends boolean | null | undefined | VotingStateDefaultArgs> = $Result.GetResult<Prisma.$VotingStatePayload, S>

  type VotingStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingStateFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingStateCountAggregateInputType | true
    }

  export interface VotingStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingState'], meta: { name: 'VotingState' } }
    /**
     * Find zero or one VotingState that matches the filter.
     * @param {VotingStateFindUniqueArgs} args - Arguments to find a VotingState
     * @example
     * // Get one VotingState
     * const votingState = await prisma.votingState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingStateFindUniqueArgs>(args: SelectSubset<T, VotingStateFindUniqueArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingState that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingStateFindUniqueOrThrowArgs} args - Arguments to find a VotingState
     * @example
     * // Get one VotingState
     * const votingState = await prisma.votingState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingStateFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateFindFirstArgs} args - Arguments to find a VotingState
     * @example
     * // Get one VotingState
     * const votingState = await prisma.votingState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingStateFindFirstArgs>(args?: SelectSubset<T, VotingStateFindFirstArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateFindFirstOrThrowArgs} args - Arguments to find a VotingState
     * @example
     * // Get one VotingState
     * const votingState = await prisma.votingState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingStateFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingStates
     * const votingStates = await prisma.votingState.findMany()
     * 
     * // Get first 10 VotingStates
     * const votingStates = await prisma.votingState.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingStateWithIdOnly = await prisma.votingState.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingStateFindManyArgs>(args?: SelectSubset<T, VotingStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingState.
     * @param {VotingStateCreateArgs} args - Arguments to create a VotingState.
     * @example
     * // Create one VotingState
     * const VotingState = await prisma.votingState.create({
     *   data: {
     *     // ... data to create a VotingState
     *   }
     * })
     * 
     */
    create<T extends VotingStateCreateArgs>(args: SelectSubset<T, VotingStateCreateArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingStates.
     * @param {VotingStateCreateManyArgs} args - Arguments to create many VotingStates.
     * @example
     * // Create many VotingStates
     * const votingState = await prisma.votingState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingStateCreateManyArgs>(args?: SelectSubset<T, VotingStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingStates and returns the data saved in the database.
     * @param {VotingStateCreateManyAndReturnArgs} args - Arguments to create many VotingStates.
     * @example
     * // Create many VotingStates
     * const votingState = await prisma.votingState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingStates and only return the `id`
     * const votingStateWithIdOnly = await prisma.votingState.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingStateCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingState.
     * @param {VotingStateDeleteArgs} args - Arguments to delete one VotingState.
     * @example
     * // Delete one VotingState
     * const VotingState = await prisma.votingState.delete({
     *   where: {
     *     // ... filter to delete one VotingState
     *   }
     * })
     * 
     */
    delete<T extends VotingStateDeleteArgs>(args: SelectSubset<T, VotingStateDeleteArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingState.
     * @param {VotingStateUpdateArgs} args - Arguments to update one VotingState.
     * @example
     * // Update one VotingState
     * const votingState = await prisma.votingState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingStateUpdateArgs>(args: SelectSubset<T, VotingStateUpdateArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingStates.
     * @param {VotingStateDeleteManyArgs} args - Arguments to filter VotingStates to delete.
     * @example
     * // Delete a few VotingStates
     * const { count } = await prisma.votingState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingStateDeleteManyArgs>(args?: SelectSubset<T, VotingStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingStates
     * const votingState = await prisma.votingState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingStateUpdateManyArgs>(args: SelectSubset<T, VotingStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingState.
     * @param {VotingStateUpsertArgs} args - Arguments to update or create a VotingState.
     * @example
     * // Update or create a VotingState
     * const votingState = await prisma.votingState.upsert({
     *   create: {
     *     // ... data to create a VotingState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingState we want to update
     *   }
     * })
     */
    upsert<T extends VotingStateUpsertArgs>(args: SelectSubset<T, VotingStateUpsertArgs<ExtArgs>>): Prisma__VotingStateClient<$Result.GetResult<Prisma.$VotingStatePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateCountArgs} args - Arguments to filter VotingStates to count.
     * @example
     * // Count the number of VotingStates
     * const count = await prisma.votingState.count({
     *   where: {
     *     // ... the filter for the VotingStates we want to count
     *   }
     * })
    **/
    count<T extends VotingStateCountArgs>(
      args?: Subset<T, VotingStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingStateAggregateArgs>(args: Subset<T, VotingStateAggregateArgs>): Prisma.PrismaPromise<GetVotingStateAggregateType<T>>

    /**
     * Group by VotingState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingStateGroupByArgs['orderBy'] }
        : { orderBy?: VotingStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingState model
   */
  readonly fields: VotingStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    votingMunicipalities<T extends VotingState$votingMunicipalitiesArgs<ExtArgs> = {}>(args?: Subset<T, VotingState$votingMunicipalitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingMunicipalityPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingState model
   */ 
  interface VotingStateFieldRefs {
    readonly id: FieldRef<"VotingState", 'String'>
    readonly description: FieldRef<"VotingState", 'String'>
    readonly createdAt: FieldRef<"VotingState", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * VotingState findUnique
   */
  export type VotingStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter, which VotingState to fetch.
     */
    where: VotingStateWhereUniqueInput
  }

  /**
   * VotingState findUniqueOrThrow
   */
  export type VotingStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter, which VotingState to fetch.
     */
    where: VotingStateWhereUniqueInput
  }

  /**
   * VotingState findFirst
   */
  export type VotingStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter, which VotingState to fetch.
     */
    where?: VotingStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingStates to fetch.
     */
    orderBy?: VotingStateOrderByWithRelationInput | VotingStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingStates.
     */
    cursor?: VotingStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingStates.
     */
    distinct?: VotingStateScalarFieldEnum | VotingStateScalarFieldEnum[]
  }

  /**
   * VotingState findFirstOrThrow
   */
  export type VotingStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter, which VotingState to fetch.
     */
    where?: VotingStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingStates to fetch.
     */
    orderBy?: VotingStateOrderByWithRelationInput | VotingStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingStates.
     */
    cursor?: VotingStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingStates.
     */
    distinct?: VotingStateScalarFieldEnum | VotingStateScalarFieldEnum[]
  }

  /**
   * VotingState findMany
   */
  export type VotingStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter, which VotingStates to fetch.
     */
    where?: VotingStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingStates to fetch.
     */
    orderBy?: VotingStateOrderByWithRelationInput | VotingStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingStates.
     */
    cursor?: VotingStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingStates.
     */
    skip?: number
    distinct?: VotingStateScalarFieldEnum | VotingStateScalarFieldEnum[]
  }

  /**
   * VotingState create
   */
  export type VotingStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingState.
     */
    data: XOR<VotingStateCreateInput, VotingStateUncheckedCreateInput>
  }

  /**
   * VotingState createMany
   */
  export type VotingStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingStates.
     */
    data: VotingStateCreateManyInput | VotingStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingState createManyAndReturn
   */
  export type VotingStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingStates.
     */
    data: VotingStateCreateManyInput | VotingStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingState update
   */
  export type VotingStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingState.
     */
    data: XOR<VotingStateUpdateInput, VotingStateUncheckedUpdateInput>
    /**
     * Choose, which VotingState to update.
     */
    where: VotingStateWhereUniqueInput
  }

  /**
   * VotingState updateMany
   */
  export type VotingStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingStates.
     */
    data: XOR<VotingStateUpdateManyMutationInput, VotingStateUncheckedUpdateManyInput>
    /**
     * Filter which VotingStates to update
     */
    where?: VotingStateWhereInput
  }

  /**
   * VotingState upsert
   */
  export type VotingStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingState to update in case it exists.
     */
    where: VotingStateWhereUniqueInput
    /**
     * In case the VotingState found by the `where` argument doesn't exist, create a new VotingState with this data.
     */
    create: XOR<VotingStateCreateInput, VotingStateUncheckedCreateInput>
    /**
     * In case the VotingState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingStateUpdateInput, VotingStateUncheckedUpdateInput>
  }

  /**
   * VotingState delete
   */
  export type VotingStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
    /**
     * Filter which VotingState to delete.
     */
    where: VotingStateWhereUniqueInput
  }

  /**
   * VotingState deleteMany
   */
  export type VotingStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingStates to delete
     */
    where?: VotingStateWhereInput
  }

  /**
   * VotingState.votingMunicipalities
   */
  export type VotingState$votingMunicipalitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingMunicipality
     */
    select?: VotingMunicipalitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingMunicipalityInclude<ExtArgs> | null
    where?: VotingMunicipalityWhereInput
    orderBy?: VotingMunicipalityOrderByWithRelationInput | VotingMunicipalityOrderByWithRelationInput[]
    cursor?: VotingMunicipalityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingMunicipalityScalarFieldEnum | VotingMunicipalityScalarFieldEnum[]
  }

  /**
   * VotingState without action
   */
  export type VotingStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingState
     */
    select?: VotingStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingStateInclude<ExtArgs> | null
  }


  /**
   * Model VotingResult
   */

  export type AggregateVotingResult = {
    _count: VotingResultCountAggregateOutputType | null
    _avg: VotingResultAvgAggregateOutputType | null
    _sum: VotingResultSumAggregateOutputType | null
    _min: VotingResultMinAggregateOutputType | null
    _max: VotingResultMaxAggregateOutputType | null
  }

  export type VotingResultAvgAggregateOutputType = {
    totalVotes: number | null
  }

  export type VotingResultSumAggregateOutputType = {
    totalVotes: number | null
  }

  export type VotingResultMinAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    totalVotes: number | null
    candidateId: string | null
    machineId: string | null
    electionId: string | null
  }

  export type VotingResultMaxAggregateOutputType = {
    id: string | null
    timestamp: Date | null
    totalVotes: number | null
    candidateId: string | null
    machineId: string | null
    electionId: string | null
  }

  export type VotingResultCountAggregateOutputType = {
    id: number
    timestamp: number
    totalVotes: number
    candidateId: number
    machineId: number
    electionId: number
    _all: number
  }


  export type VotingResultAvgAggregateInputType = {
    totalVotes?: true
  }

  export type VotingResultSumAggregateInputType = {
    totalVotes?: true
  }

  export type VotingResultMinAggregateInputType = {
    id?: true
    timestamp?: true
    totalVotes?: true
    candidateId?: true
    machineId?: true
    electionId?: true
  }

  export type VotingResultMaxAggregateInputType = {
    id?: true
    timestamp?: true
    totalVotes?: true
    candidateId?: true
    machineId?: true
    electionId?: true
  }

  export type VotingResultCountAggregateInputType = {
    id?: true
    timestamp?: true
    totalVotes?: true
    candidateId?: true
    machineId?: true
    electionId?: true
    _all?: true
  }

  export type VotingResultAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingResult to aggregate.
     */
    where?: VotingResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingResults to fetch.
     */
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: VotingResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned VotingResults
    **/
    _count?: true | VotingResultCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: VotingResultAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: VotingResultSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: VotingResultMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: VotingResultMaxAggregateInputType
  }

  export type GetVotingResultAggregateType<T extends VotingResultAggregateArgs> = {
        [P in keyof T & keyof AggregateVotingResult]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateVotingResult[P]>
      : GetScalarType<T[P], AggregateVotingResult[P]>
  }




  export type VotingResultGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: VotingResultWhereInput
    orderBy?: VotingResultOrderByWithAggregationInput | VotingResultOrderByWithAggregationInput[]
    by: VotingResultScalarFieldEnum[] | VotingResultScalarFieldEnum
    having?: VotingResultScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: VotingResultCountAggregateInputType | true
    _avg?: VotingResultAvgAggregateInputType
    _sum?: VotingResultSumAggregateInputType
    _min?: VotingResultMinAggregateInputType
    _max?: VotingResultMaxAggregateInputType
  }

  export type VotingResultGroupByOutputType = {
    id: string
    timestamp: Date
    totalVotes: number
    candidateId: string | null
    machineId: string
    electionId: string
    _count: VotingResultCountAggregateOutputType | null
    _avg: VotingResultAvgAggregateOutputType | null
    _sum: VotingResultSumAggregateOutputType | null
    _min: VotingResultMinAggregateOutputType | null
    _max: VotingResultMaxAggregateOutputType | null
  }

  type GetVotingResultGroupByPayload<T extends VotingResultGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<VotingResultGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof VotingResultGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], VotingResultGroupByOutputType[P]>
            : GetScalarType<T[P], VotingResultGroupByOutputType[P]>
        }
      >
    >


  export type VotingResultSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    totalVotes?: boolean
    candidateId?: boolean
    machineId?: boolean
    electionId?: boolean
    candidate?: boolean | VotingResult$candidateArgs<ExtArgs>
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingResult"]>

  export type VotingResultSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    timestamp?: boolean
    totalVotes?: boolean
    candidateId?: boolean
    machineId?: boolean
    electionId?: boolean
    candidate?: boolean | VotingResult$candidateArgs<ExtArgs>
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["votingResult"]>

  export type VotingResultSelectScalar = {
    id?: boolean
    timestamp?: boolean
    totalVotes?: boolean
    candidateId?: boolean
    machineId?: boolean
    electionId?: boolean
  }

  export type VotingResultInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | VotingResult$candidateArgs<ExtArgs>
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }
  export type VotingResultIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    candidate?: boolean | VotingResult$candidateArgs<ExtArgs>
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }

  export type $VotingResultPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "VotingResult"
    objects: {
      candidate: Prisma.$CandidatePayload<ExtArgs> | null
      votingMachine: Prisma.$VotingMachinePayload<ExtArgs>
      election: Prisma.$ElectionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      timestamp: Date
      totalVotes: number
      candidateId: string | null
      machineId: string
      electionId: string
    }, ExtArgs["result"]["votingResult"]>
    composites: {}
  }

  type VotingResultGetPayload<S extends boolean | null | undefined | VotingResultDefaultArgs> = $Result.GetResult<Prisma.$VotingResultPayload, S>

  type VotingResultCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<VotingResultFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: VotingResultCountAggregateInputType | true
    }

  export interface VotingResultDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['VotingResult'], meta: { name: 'VotingResult' } }
    /**
     * Find zero or one VotingResult that matches the filter.
     * @param {VotingResultFindUniqueArgs} args - Arguments to find a VotingResult
     * @example
     * // Get one VotingResult
     * const votingResult = await prisma.votingResult.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VotingResultFindUniqueArgs>(args: SelectSubset<T, VotingResultFindUniqueArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one VotingResult that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {VotingResultFindUniqueOrThrowArgs} args - Arguments to find a VotingResult
     * @example
     * // Get one VotingResult
     * const votingResult = await prisma.votingResult.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VotingResultFindUniqueOrThrowArgs>(args: SelectSubset<T, VotingResultFindUniqueOrThrowArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first VotingResult that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultFindFirstArgs} args - Arguments to find a VotingResult
     * @example
     * // Get one VotingResult
     * const votingResult = await prisma.votingResult.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VotingResultFindFirstArgs>(args?: SelectSubset<T, VotingResultFindFirstArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first VotingResult that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultFindFirstOrThrowArgs} args - Arguments to find a VotingResult
     * @example
     * // Get one VotingResult
     * const votingResult = await prisma.votingResult.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VotingResultFindFirstOrThrowArgs>(args?: SelectSubset<T, VotingResultFindFirstOrThrowArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more VotingResults that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all VotingResults
     * const votingResults = await prisma.votingResult.findMany()
     * 
     * // Get first 10 VotingResults
     * const votingResults = await prisma.votingResult.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const votingResultWithIdOnly = await prisma.votingResult.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends VotingResultFindManyArgs>(args?: SelectSubset<T, VotingResultFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a VotingResult.
     * @param {VotingResultCreateArgs} args - Arguments to create a VotingResult.
     * @example
     * // Create one VotingResult
     * const VotingResult = await prisma.votingResult.create({
     *   data: {
     *     // ... data to create a VotingResult
     *   }
     * })
     * 
     */
    create<T extends VotingResultCreateArgs>(args: SelectSubset<T, VotingResultCreateArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many VotingResults.
     * @param {VotingResultCreateManyArgs} args - Arguments to create many VotingResults.
     * @example
     * // Create many VotingResults
     * const votingResult = await prisma.votingResult.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends VotingResultCreateManyArgs>(args?: SelectSubset<T, VotingResultCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many VotingResults and returns the data saved in the database.
     * @param {VotingResultCreateManyAndReturnArgs} args - Arguments to create many VotingResults.
     * @example
     * // Create many VotingResults
     * const votingResult = await prisma.votingResult.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many VotingResults and only return the `id`
     * const votingResultWithIdOnly = await prisma.votingResult.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends VotingResultCreateManyAndReturnArgs>(args?: SelectSubset<T, VotingResultCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a VotingResult.
     * @param {VotingResultDeleteArgs} args - Arguments to delete one VotingResult.
     * @example
     * // Delete one VotingResult
     * const VotingResult = await prisma.votingResult.delete({
     *   where: {
     *     // ... filter to delete one VotingResult
     *   }
     * })
     * 
     */
    delete<T extends VotingResultDeleteArgs>(args: SelectSubset<T, VotingResultDeleteArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one VotingResult.
     * @param {VotingResultUpdateArgs} args - Arguments to update one VotingResult.
     * @example
     * // Update one VotingResult
     * const votingResult = await prisma.votingResult.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends VotingResultUpdateArgs>(args: SelectSubset<T, VotingResultUpdateArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more VotingResults.
     * @param {VotingResultDeleteManyArgs} args - Arguments to filter VotingResults to delete.
     * @example
     * // Delete a few VotingResults
     * const { count } = await prisma.votingResult.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends VotingResultDeleteManyArgs>(args?: SelectSubset<T, VotingResultDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more VotingResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many VotingResults
     * const votingResult = await prisma.votingResult.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends VotingResultUpdateManyArgs>(args: SelectSubset<T, VotingResultUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one VotingResult.
     * @param {VotingResultUpsertArgs} args - Arguments to update or create a VotingResult.
     * @example
     * // Update or create a VotingResult
     * const votingResult = await prisma.votingResult.upsert({
     *   create: {
     *     // ... data to create a VotingResult
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the VotingResult we want to update
     *   }
     * })
     */
    upsert<T extends VotingResultUpsertArgs>(args: SelectSubset<T, VotingResultUpsertArgs<ExtArgs>>): Prisma__VotingResultClient<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of VotingResults.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultCountArgs} args - Arguments to filter VotingResults to count.
     * @example
     * // Count the number of VotingResults
     * const count = await prisma.votingResult.count({
     *   where: {
     *     // ... the filter for the VotingResults we want to count
     *   }
     * })
    **/
    count<T extends VotingResultCountArgs>(
      args?: Subset<T, VotingResultCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], VotingResultCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a VotingResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends VotingResultAggregateArgs>(args: Subset<T, VotingResultAggregateArgs>): Prisma.PrismaPromise<GetVotingResultAggregateType<T>>

    /**
     * Group by VotingResult.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VotingResultGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends VotingResultGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: VotingResultGroupByArgs['orderBy'] }
        : { orderBy?: VotingResultGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, VotingResultGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVotingResultGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the VotingResult model
   */
  readonly fields: VotingResultFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for VotingResult.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__VotingResultClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    candidate<T extends VotingResult$candidateArgs<ExtArgs> = {}>(args?: Subset<T, VotingResult$candidateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    votingMachine<T extends VotingMachineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingMachineDefaultArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the VotingResult model
   */ 
  interface VotingResultFieldRefs {
    readonly id: FieldRef<"VotingResult", 'String'>
    readonly timestamp: FieldRef<"VotingResult", 'DateTime'>
    readonly totalVotes: FieldRef<"VotingResult", 'Int'>
    readonly candidateId: FieldRef<"VotingResult", 'String'>
    readonly machineId: FieldRef<"VotingResult", 'String'>
    readonly electionId: FieldRef<"VotingResult", 'String'>
  }
    

  // Custom InputTypes
  /**
   * VotingResult findUnique
   */
  export type VotingResultFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter, which VotingResult to fetch.
     */
    where: VotingResultWhereUniqueInput
  }

  /**
   * VotingResult findUniqueOrThrow
   */
  export type VotingResultFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter, which VotingResult to fetch.
     */
    where: VotingResultWhereUniqueInput
  }

  /**
   * VotingResult findFirst
   */
  export type VotingResultFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter, which VotingResult to fetch.
     */
    where?: VotingResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingResults to fetch.
     */
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingResults.
     */
    cursor?: VotingResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingResults.
     */
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * VotingResult findFirstOrThrow
   */
  export type VotingResultFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter, which VotingResult to fetch.
     */
    where?: VotingResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingResults to fetch.
     */
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for VotingResults.
     */
    cursor?: VotingResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingResults.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of VotingResults.
     */
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * VotingResult findMany
   */
  export type VotingResultFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter, which VotingResults to fetch.
     */
    where?: VotingResultWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of VotingResults to fetch.
     */
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing VotingResults.
     */
    cursor?: VotingResultWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` VotingResults from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` VotingResults.
     */
    skip?: number
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * VotingResult create
   */
  export type VotingResultCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * The data needed to create a VotingResult.
     */
    data: XOR<VotingResultCreateInput, VotingResultUncheckedCreateInput>
  }

  /**
   * VotingResult createMany
   */
  export type VotingResultCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many VotingResults.
     */
    data: VotingResultCreateManyInput | VotingResultCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * VotingResult createManyAndReturn
   */
  export type VotingResultCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many VotingResults.
     */
    data: VotingResultCreateManyInput | VotingResultCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * VotingResult update
   */
  export type VotingResultUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * The data needed to update a VotingResult.
     */
    data: XOR<VotingResultUpdateInput, VotingResultUncheckedUpdateInput>
    /**
     * Choose, which VotingResult to update.
     */
    where: VotingResultWhereUniqueInput
  }

  /**
   * VotingResult updateMany
   */
  export type VotingResultUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update VotingResults.
     */
    data: XOR<VotingResultUpdateManyMutationInput, VotingResultUncheckedUpdateManyInput>
    /**
     * Filter which VotingResults to update
     */
    where?: VotingResultWhereInput
  }

  /**
   * VotingResult upsert
   */
  export type VotingResultUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * The filter to search for the VotingResult to update in case it exists.
     */
    where: VotingResultWhereUniqueInput
    /**
     * In case the VotingResult found by the `where` argument doesn't exist, create a new VotingResult with this data.
     */
    create: XOR<VotingResultCreateInput, VotingResultUncheckedCreateInput>
    /**
     * In case the VotingResult was found with the provided `where` argument, update it with this data.
     */
    update: XOR<VotingResultUpdateInput, VotingResultUncheckedUpdateInput>
  }

  /**
   * VotingResult delete
   */
  export type VotingResultDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    /**
     * Filter which VotingResult to delete.
     */
    where: VotingResultWhereUniqueInput
  }

  /**
   * VotingResult deleteMany
   */
  export type VotingResultDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which VotingResults to delete
     */
    where?: VotingResultWhereInput
  }

  /**
   * VotingResult.candidate
   */
  export type VotingResult$candidateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    where?: CandidateWhereInput
  }

  /**
   * VotingResult without action
   */
  export type VotingResultDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
  }


  /**
   * Model TransmissionReport
   */

  export type AggregateTransmissionReport = {
    _count: TransmissionReportCountAggregateOutputType | null
    _avg: TransmissionReportAvgAggregateOutputType | null
    _sum: TransmissionReportSumAggregateOutputType | null
    _min: TransmissionReportMinAggregateOutputType | null
    _max: TransmissionReportMaxAggregateOutputType | null
  }

  export type TransmissionReportAvgAggregateOutputType = {
    totalVoters: number | null
    blankVotes: number | null
    nullVotes: number | null
  }

  export type TransmissionReportSumAggregateOutputType = {
    totalVoters: number | null
    blankVotes: number | null
    nullVotes: number | null
  }

  export type TransmissionReportMinAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    totalVoters: number | null
    blankVotes: number | null
    nullVotes: number | null
    hashSignature: string | null
    status: string | null
    machineId: string | null
    electionId: string | null
  }

  export type TransmissionReportMaxAggregateOutputType = {
    id: string | null
    createdAt: Date | null
    totalVoters: number | null
    blankVotes: number | null
    nullVotes: number | null
    hashSignature: string | null
    status: string | null
    machineId: string | null
    electionId: string | null
  }

  export type TransmissionReportCountAggregateOutputType = {
    id: number
    createdAt: number
    totalVoters: number
    blankVotes: number
    nullVotes: number
    hashSignature: number
    status: number
    machineId: number
    electionId: number
    _all: number
  }


  export type TransmissionReportAvgAggregateInputType = {
    totalVoters?: true
    blankVotes?: true
    nullVotes?: true
  }

  export type TransmissionReportSumAggregateInputType = {
    totalVoters?: true
    blankVotes?: true
    nullVotes?: true
  }

  export type TransmissionReportMinAggregateInputType = {
    id?: true
    createdAt?: true
    totalVoters?: true
    blankVotes?: true
    nullVotes?: true
    hashSignature?: true
    status?: true
    machineId?: true
    electionId?: true
  }

  export type TransmissionReportMaxAggregateInputType = {
    id?: true
    createdAt?: true
    totalVoters?: true
    blankVotes?: true
    nullVotes?: true
    hashSignature?: true
    status?: true
    machineId?: true
    electionId?: true
  }

  export type TransmissionReportCountAggregateInputType = {
    id?: true
    createdAt?: true
    totalVoters?: true
    blankVotes?: true
    nullVotes?: true
    hashSignature?: true
    status?: true
    machineId?: true
    electionId?: true
    _all?: true
  }

  export type TransmissionReportAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransmissionReport to aggregate.
     */
    where?: TransmissionReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransmissionReports to fetch.
     */
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TransmissionReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransmissionReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransmissionReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TransmissionReports
    **/
    _count?: true | TransmissionReportCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TransmissionReportAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TransmissionReportSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TransmissionReportMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TransmissionReportMaxAggregateInputType
  }

  export type GetTransmissionReportAggregateType<T extends TransmissionReportAggregateArgs> = {
        [P in keyof T & keyof AggregateTransmissionReport]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTransmissionReport[P]>
      : GetScalarType<T[P], AggregateTransmissionReport[P]>
  }




  export type TransmissionReportGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TransmissionReportWhereInput
    orderBy?: TransmissionReportOrderByWithAggregationInput | TransmissionReportOrderByWithAggregationInput[]
    by: TransmissionReportScalarFieldEnum[] | TransmissionReportScalarFieldEnum
    having?: TransmissionReportScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TransmissionReportCountAggregateInputType | true
    _avg?: TransmissionReportAvgAggregateInputType
    _sum?: TransmissionReportSumAggregateInputType
    _min?: TransmissionReportMinAggregateInputType
    _max?: TransmissionReportMaxAggregateInputType
  }

  export type TransmissionReportGroupByOutputType = {
    id: string
    createdAt: Date
    totalVoters: number
    blankVotes: number
    nullVotes: number
    hashSignature: string
    status: string
    machineId: string
    electionId: string
    _count: TransmissionReportCountAggregateOutputType | null
    _avg: TransmissionReportAvgAggregateOutputType | null
    _sum: TransmissionReportSumAggregateOutputType | null
    _min: TransmissionReportMinAggregateOutputType | null
    _max: TransmissionReportMaxAggregateOutputType | null
  }

  type GetTransmissionReportGroupByPayload<T extends TransmissionReportGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TransmissionReportGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TransmissionReportGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TransmissionReportGroupByOutputType[P]>
            : GetScalarType<T[P], TransmissionReportGroupByOutputType[P]>
        }
      >
    >


  export type TransmissionReportSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    totalVoters?: boolean
    blankVotes?: boolean
    nullVotes?: boolean
    hashSignature?: boolean
    status?: boolean
    machineId?: boolean
    electionId?: boolean
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidateVotes?: boolean | TransmissionReport$candidateVotesArgs<ExtArgs>
    _count?: boolean | TransmissionReportCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transmissionReport"]>

  export type TransmissionReportSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    createdAt?: boolean
    totalVoters?: boolean
    blankVotes?: boolean
    nullVotes?: boolean
    hashSignature?: boolean
    status?: boolean
    machineId?: boolean
    electionId?: boolean
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["transmissionReport"]>

  export type TransmissionReportSelectScalar = {
    id?: boolean
    createdAt?: boolean
    totalVoters?: boolean
    blankVotes?: boolean
    nullVotes?: boolean
    hashSignature?: boolean
    status?: boolean
    machineId?: boolean
    electionId?: boolean
  }

  export type TransmissionReportInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
    candidateVotes?: boolean | TransmissionReport$candidateVotesArgs<ExtArgs>
    _count?: boolean | TransmissionReportCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TransmissionReportIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingMachine?: boolean | VotingMachineDefaultArgs<ExtArgs>
    election?: boolean | ElectionDefaultArgs<ExtArgs>
  }

  export type $TransmissionReportPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TransmissionReport"
    objects: {
      votingMachine: Prisma.$VotingMachinePayload<ExtArgs>
      election: Prisma.$ElectionPayload<ExtArgs>
      candidateVotes: Prisma.$CandidateVotePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      createdAt: Date
      totalVoters: number
      blankVotes: number
      nullVotes: number
      hashSignature: string
      status: string
      machineId: string
      electionId: string
    }, ExtArgs["result"]["transmissionReport"]>
    composites: {}
  }

  type TransmissionReportGetPayload<S extends boolean | null | undefined | TransmissionReportDefaultArgs> = $Result.GetResult<Prisma.$TransmissionReportPayload, S>

  type TransmissionReportCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TransmissionReportFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TransmissionReportCountAggregateInputType | true
    }

  export interface TransmissionReportDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TransmissionReport'], meta: { name: 'TransmissionReport' } }
    /**
     * Find zero or one TransmissionReport that matches the filter.
     * @param {TransmissionReportFindUniqueArgs} args - Arguments to find a TransmissionReport
     * @example
     * // Get one TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TransmissionReportFindUniqueArgs>(args: SelectSubset<T, TransmissionReportFindUniqueArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TransmissionReport that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TransmissionReportFindUniqueOrThrowArgs} args - Arguments to find a TransmissionReport
     * @example
     * // Get one TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TransmissionReportFindUniqueOrThrowArgs>(args: SelectSubset<T, TransmissionReportFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TransmissionReport that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportFindFirstArgs} args - Arguments to find a TransmissionReport
     * @example
     * // Get one TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TransmissionReportFindFirstArgs>(args?: SelectSubset<T, TransmissionReportFindFirstArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TransmissionReport that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportFindFirstOrThrowArgs} args - Arguments to find a TransmissionReport
     * @example
     * // Get one TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TransmissionReportFindFirstOrThrowArgs>(args?: SelectSubset<T, TransmissionReportFindFirstOrThrowArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TransmissionReports that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TransmissionReports
     * const transmissionReports = await prisma.transmissionReport.findMany()
     * 
     * // Get first 10 TransmissionReports
     * const transmissionReports = await prisma.transmissionReport.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const transmissionReportWithIdOnly = await prisma.transmissionReport.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TransmissionReportFindManyArgs>(args?: SelectSubset<T, TransmissionReportFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TransmissionReport.
     * @param {TransmissionReportCreateArgs} args - Arguments to create a TransmissionReport.
     * @example
     * // Create one TransmissionReport
     * const TransmissionReport = await prisma.transmissionReport.create({
     *   data: {
     *     // ... data to create a TransmissionReport
     *   }
     * })
     * 
     */
    create<T extends TransmissionReportCreateArgs>(args: SelectSubset<T, TransmissionReportCreateArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TransmissionReports.
     * @param {TransmissionReportCreateManyArgs} args - Arguments to create many TransmissionReports.
     * @example
     * // Create many TransmissionReports
     * const transmissionReport = await prisma.transmissionReport.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TransmissionReportCreateManyArgs>(args?: SelectSubset<T, TransmissionReportCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TransmissionReports and returns the data saved in the database.
     * @param {TransmissionReportCreateManyAndReturnArgs} args - Arguments to create many TransmissionReports.
     * @example
     * // Create many TransmissionReports
     * const transmissionReport = await prisma.transmissionReport.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TransmissionReports and only return the `id`
     * const transmissionReportWithIdOnly = await prisma.transmissionReport.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TransmissionReportCreateManyAndReturnArgs>(args?: SelectSubset<T, TransmissionReportCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TransmissionReport.
     * @param {TransmissionReportDeleteArgs} args - Arguments to delete one TransmissionReport.
     * @example
     * // Delete one TransmissionReport
     * const TransmissionReport = await prisma.transmissionReport.delete({
     *   where: {
     *     // ... filter to delete one TransmissionReport
     *   }
     * })
     * 
     */
    delete<T extends TransmissionReportDeleteArgs>(args: SelectSubset<T, TransmissionReportDeleteArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TransmissionReport.
     * @param {TransmissionReportUpdateArgs} args - Arguments to update one TransmissionReport.
     * @example
     * // Update one TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TransmissionReportUpdateArgs>(args: SelectSubset<T, TransmissionReportUpdateArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TransmissionReports.
     * @param {TransmissionReportDeleteManyArgs} args - Arguments to filter TransmissionReports to delete.
     * @example
     * // Delete a few TransmissionReports
     * const { count } = await prisma.transmissionReport.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TransmissionReportDeleteManyArgs>(args?: SelectSubset<T, TransmissionReportDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TransmissionReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TransmissionReports
     * const transmissionReport = await prisma.transmissionReport.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TransmissionReportUpdateManyArgs>(args: SelectSubset<T, TransmissionReportUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TransmissionReport.
     * @param {TransmissionReportUpsertArgs} args - Arguments to update or create a TransmissionReport.
     * @example
     * // Update or create a TransmissionReport
     * const transmissionReport = await prisma.transmissionReport.upsert({
     *   create: {
     *     // ... data to create a TransmissionReport
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TransmissionReport we want to update
     *   }
     * })
     */
    upsert<T extends TransmissionReportUpsertArgs>(args: SelectSubset<T, TransmissionReportUpsertArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TransmissionReports.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportCountArgs} args - Arguments to filter TransmissionReports to count.
     * @example
     * // Count the number of TransmissionReports
     * const count = await prisma.transmissionReport.count({
     *   where: {
     *     // ... the filter for the TransmissionReports we want to count
     *   }
     * })
    **/
    count<T extends TransmissionReportCountArgs>(
      args?: Subset<T, TransmissionReportCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TransmissionReportCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TransmissionReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TransmissionReportAggregateArgs>(args: Subset<T, TransmissionReportAggregateArgs>): Prisma.PrismaPromise<GetTransmissionReportAggregateType<T>>

    /**
     * Group by TransmissionReport.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TransmissionReportGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TransmissionReportGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TransmissionReportGroupByArgs['orderBy'] }
        : { orderBy?: TransmissionReportGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TransmissionReportGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTransmissionReportGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TransmissionReport model
   */
  readonly fields: TransmissionReportFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TransmissionReport.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TransmissionReportClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    votingMachine<T extends VotingMachineDefaultArgs<ExtArgs> = {}>(args?: Subset<T, VotingMachineDefaultArgs<ExtArgs>>): Prisma__VotingMachineClient<$Result.GetResult<Prisma.$VotingMachinePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    election<T extends ElectionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ElectionDefaultArgs<ExtArgs>>): Prisma__ElectionClient<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    candidateVotes<T extends TransmissionReport$candidateVotesArgs<ExtArgs> = {}>(args?: Subset<T, TransmissionReport$candidateVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TransmissionReport model
   */ 
  interface TransmissionReportFieldRefs {
    readonly id: FieldRef<"TransmissionReport", 'String'>
    readonly createdAt: FieldRef<"TransmissionReport", 'DateTime'>
    readonly totalVoters: FieldRef<"TransmissionReport", 'Int'>
    readonly blankVotes: FieldRef<"TransmissionReport", 'Int'>
    readonly nullVotes: FieldRef<"TransmissionReport", 'Int'>
    readonly hashSignature: FieldRef<"TransmissionReport", 'String'>
    readonly status: FieldRef<"TransmissionReport", 'String'>
    readonly machineId: FieldRef<"TransmissionReport", 'String'>
    readonly electionId: FieldRef<"TransmissionReport", 'String'>
  }
    

  // Custom InputTypes
  /**
   * TransmissionReport findUnique
   */
  export type TransmissionReportFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter, which TransmissionReport to fetch.
     */
    where: TransmissionReportWhereUniqueInput
  }

  /**
   * TransmissionReport findUniqueOrThrow
   */
  export type TransmissionReportFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter, which TransmissionReport to fetch.
     */
    where: TransmissionReportWhereUniqueInput
  }

  /**
   * TransmissionReport findFirst
   */
  export type TransmissionReportFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter, which TransmissionReport to fetch.
     */
    where?: TransmissionReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransmissionReports to fetch.
     */
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransmissionReports.
     */
    cursor?: TransmissionReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransmissionReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransmissionReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransmissionReports.
     */
    distinct?: TransmissionReportScalarFieldEnum | TransmissionReportScalarFieldEnum[]
  }

  /**
   * TransmissionReport findFirstOrThrow
   */
  export type TransmissionReportFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter, which TransmissionReport to fetch.
     */
    where?: TransmissionReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransmissionReports to fetch.
     */
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TransmissionReports.
     */
    cursor?: TransmissionReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransmissionReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransmissionReports.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TransmissionReports.
     */
    distinct?: TransmissionReportScalarFieldEnum | TransmissionReportScalarFieldEnum[]
  }

  /**
   * TransmissionReport findMany
   */
  export type TransmissionReportFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter, which TransmissionReports to fetch.
     */
    where?: TransmissionReportWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TransmissionReports to fetch.
     */
    orderBy?: TransmissionReportOrderByWithRelationInput | TransmissionReportOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TransmissionReports.
     */
    cursor?: TransmissionReportWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TransmissionReports from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TransmissionReports.
     */
    skip?: number
    distinct?: TransmissionReportScalarFieldEnum | TransmissionReportScalarFieldEnum[]
  }

  /**
   * TransmissionReport create
   */
  export type TransmissionReportCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * The data needed to create a TransmissionReport.
     */
    data: XOR<TransmissionReportCreateInput, TransmissionReportUncheckedCreateInput>
  }

  /**
   * TransmissionReport createMany
   */
  export type TransmissionReportCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TransmissionReports.
     */
    data: TransmissionReportCreateManyInput | TransmissionReportCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TransmissionReport createManyAndReturn
   */
  export type TransmissionReportCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TransmissionReports.
     */
    data: TransmissionReportCreateManyInput | TransmissionReportCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TransmissionReport update
   */
  export type TransmissionReportUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * The data needed to update a TransmissionReport.
     */
    data: XOR<TransmissionReportUpdateInput, TransmissionReportUncheckedUpdateInput>
    /**
     * Choose, which TransmissionReport to update.
     */
    where: TransmissionReportWhereUniqueInput
  }

  /**
   * TransmissionReport updateMany
   */
  export type TransmissionReportUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TransmissionReports.
     */
    data: XOR<TransmissionReportUpdateManyMutationInput, TransmissionReportUncheckedUpdateManyInput>
    /**
     * Filter which TransmissionReports to update
     */
    where?: TransmissionReportWhereInput
  }

  /**
   * TransmissionReport upsert
   */
  export type TransmissionReportUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * The filter to search for the TransmissionReport to update in case it exists.
     */
    where: TransmissionReportWhereUniqueInput
    /**
     * In case the TransmissionReport found by the `where` argument doesn't exist, create a new TransmissionReport with this data.
     */
    create: XOR<TransmissionReportCreateInput, TransmissionReportUncheckedCreateInput>
    /**
     * In case the TransmissionReport was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TransmissionReportUpdateInput, TransmissionReportUncheckedUpdateInput>
  }

  /**
   * TransmissionReport delete
   */
  export type TransmissionReportDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
    /**
     * Filter which TransmissionReport to delete.
     */
    where: TransmissionReportWhereUniqueInput
  }

  /**
   * TransmissionReport deleteMany
   */
  export type TransmissionReportDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TransmissionReports to delete
     */
    where?: TransmissionReportWhereInput
  }

  /**
   * TransmissionReport.candidateVotes
   */
  export type TransmissionReport$candidateVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    where?: CandidateVoteWhereInput
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    cursor?: CandidateVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidateVoteScalarFieldEnum | CandidateVoteScalarFieldEnum[]
  }

  /**
   * TransmissionReport without action
   */
  export type TransmissionReportDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TransmissionReport
     */
    select?: TransmissionReportSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TransmissionReportInclude<ExtArgs> | null
  }


  /**
   * Model CandidateVote
   */

  export type AggregateCandidateVote = {
    _count: CandidateVoteCountAggregateOutputType | null
    _avg: CandidateVoteAvgAggregateOutputType | null
    _sum: CandidateVoteSumAggregateOutputType | null
    _min: CandidateVoteMinAggregateOutputType | null
    _max: CandidateVoteMaxAggregateOutputType | null
  }

  export type CandidateVoteAvgAggregateOutputType = {
    votes: number | null
  }

  export type CandidateVoteSumAggregateOutputType = {
    votes: number | null
  }

  export type CandidateVoteMinAggregateOutputType = {
    id: string | null
    votes: number | null
    transmissionId: string | null
    candidateId: string | null
  }

  export type CandidateVoteMaxAggregateOutputType = {
    id: string | null
    votes: number | null
    transmissionId: string | null
    candidateId: string | null
  }

  export type CandidateVoteCountAggregateOutputType = {
    id: number
    votes: number
    transmissionId: number
    candidateId: number
    _all: number
  }


  export type CandidateVoteAvgAggregateInputType = {
    votes?: true
  }

  export type CandidateVoteSumAggregateInputType = {
    votes?: true
  }

  export type CandidateVoteMinAggregateInputType = {
    id?: true
    votes?: true
    transmissionId?: true
    candidateId?: true
  }

  export type CandidateVoteMaxAggregateInputType = {
    id?: true
    votes?: true
    transmissionId?: true
    candidateId?: true
  }

  export type CandidateVoteCountAggregateInputType = {
    id?: true
    votes?: true
    transmissionId?: true
    candidateId?: true
    _all?: true
  }

  export type CandidateVoteAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateVote to aggregate.
     */
    where?: CandidateVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateVotes to fetch.
     */
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned CandidateVotes
    **/
    _count?: true | CandidateVoteCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CandidateVoteAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CandidateVoteSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateVoteMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateVoteMaxAggregateInputType
  }

  export type GetCandidateVoteAggregateType<T extends CandidateVoteAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidateVote]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidateVote[P]>
      : GetScalarType<T[P], AggregateCandidateVote[P]>
  }




  export type CandidateVoteGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateVoteWhereInput
    orderBy?: CandidateVoteOrderByWithAggregationInput | CandidateVoteOrderByWithAggregationInput[]
    by: CandidateVoteScalarFieldEnum[] | CandidateVoteScalarFieldEnum
    having?: CandidateVoteScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateVoteCountAggregateInputType | true
    _avg?: CandidateVoteAvgAggregateInputType
    _sum?: CandidateVoteSumAggregateInputType
    _min?: CandidateVoteMinAggregateInputType
    _max?: CandidateVoteMaxAggregateInputType
  }

  export type CandidateVoteGroupByOutputType = {
    id: string
    votes: number
    transmissionId: string
    candidateId: string
    _count: CandidateVoteCountAggregateOutputType | null
    _avg: CandidateVoteAvgAggregateOutputType | null
    _sum: CandidateVoteSumAggregateOutputType | null
    _min: CandidateVoteMinAggregateOutputType | null
    _max: CandidateVoteMaxAggregateOutputType | null
  }

  type GetCandidateVoteGroupByPayload<T extends CandidateVoteGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateVoteGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateVoteGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateVoteGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateVoteGroupByOutputType[P]>
        }
      >
    >


  export type CandidateVoteSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    votes?: boolean
    transmissionId?: boolean
    candidateId?: boolean
    transmission?: boolean | TransmissionReportDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidateVote"]>

  export type CandidateVoteSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    votes?: boolean
    transmissionId?: boolean
    candidateId?: boolean
    transmission?: boolean | TransmissionReportDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidateVote"]>

  export type CandidateVoteSelectScalar = {
    id?: boolean
    votes?: boolean
    transmissionId?: boolean
    candidateId?: boolean
  }

  export type CandidateVoteInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transmission?: boolean | TransmissionReportDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }
  export type CandidateVoteIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    transmission?: boolean | TransmissionReportDefaultArgs<ExtArgs>
    candidate?: boolean | CandidateDefaultArgs<ExtArgs>
  }

  export type $CandidateVotePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "CandidateVote"
    objects: {
      transmission: Prisma.$TransmissionReportPayload<ExtArgs>
      candidate: Prisma.$CandidatePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      votes: number
      transmissionId: string
      candidateId: string
    }, ExtArgs["result"]["candidateVote"]>
    composites: {}
  }

  type CandidateVoteGetPayload<S extends boolean | null | undefined | CandidateVoteDefaultArgs> = $Result.GetResult<Prisma.$CandidateVotePayload, S>

  type CandidateVoteCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CandidateVoteFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CandidateVoteCountAggregateInputType | true
    }

  export interface CandidateVoteDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['CandidateVote'], meta: { name: 'CandidateVote' } }
    /**
     * Find zero or one CandidateVote that matches the filter.
     * @param {CandidateVoteFindUniqueArgs} args - Arguments to find a CandidateVote
     * @example
     * // Get one CandidateVote
     * const candidateVote = await prisma.candidateVote.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateVoteFindUniqueArgs>(args: SelectSubset<T, CandidateVoteFindUniqueArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one CandidateVote that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CandidateVoteFindUniqueOrThrowArgs} args - Arguments to find a CandidateVote
     * @example
     * // Get one CandidateVote
     * const candidateVote = await prisma.candidateVote.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateVoteFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateVoteFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first CandidateVote that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteFindFirstArgs} args - Arguments to find a CandidateVote
     * @example
     * // Get one CandidateVote
     * const candidateVote = await prisma.candidateVote.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateVoteFindFirstArgs>(args?: SelectSubset<T, CandidateVoteFindFirstArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first CandidateVote that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteFindFirstOrThrowArgs} args - Arguments to find a CandidateVote
     * @example
     * // Get one CandidateVote
     * const candidateVote = await prisma.candidateVote.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateVoteFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateVoteFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more CandidateVotes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all CandidateVotes
     * const candidateVotes = await prisma.candidateVote.findMany()
     * 
     * // Get first 10 CandidateVotes
     * const candidateVotes = await prisma.candidateVote.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidateVoteWithIdOnly = await prisma.candidateVote.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidateVoteFindManyArgs>(args?: SelectSubset<T, CandidateVoteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a CandidateVote.
     * @param {CandidateVoteCreateArgs} args - Arguments to create a CandidateVote.
     * @example
     * // Create one CandidateVote
     * const CandidateVote = await prisma.candidateVote.create({
     *   data: {
     *     // ... data to create a CandidateVote
     *   }
     * })
     * 
     */
    create<T extends CandidateVoteCreateArgs>(args: SelectSubset<T, CandidateVoteCreateArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many CandidateVotes.
     * @param {CandidateVoteCreateManyArgs} args - Arguments to create many CandidateVotes.
     * @example
     * // Create many CandidateVotes
     * const candidateVote = await prisma.candidateVote.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateVoteCreateManyArgs>(args?: SelectSubset<T, CandidateVoteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many CandidateVotes and returns the data saved in the database.
     * @param {CandidateVoteCreateManyAndReturnArgs} args - Arguments to create many CandidateVotes.
     * @example
     * // Create many CandidateVotes
     * const candidateVote = await prisma.candidateVote.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many CandidateVotes and only return the `id`
     * const candidateVoteWithIdOnly = await prisma.candidateVote.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateVoteCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateVoteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a CandidateVote.
     * @param {CandidateVoteDeleteArgs} args - Arguments to delete one CandidateVote.
     * @example
     * // Delete one CandidateVote
     * const CandidateVote = await prisma.candidateVote.delete({
     *   where: {
     *     // ... filter to delete one CandidateVote
     *   }
     * })
     * 
     */
    delete<T extends CandidateVoteDeleteArgs>(args: SelectSubset<T, CandidateVoteDeleteArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one CandidateVote.
     * @param {CandidateVoteUpdateArgs} args - Arguments to update one CandidateVote.
     * @example
     * // Update one CandidateVote
     * const candidateVote = await prisma.candidateVote.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateVoteUpdateArgs>(args: SelectSubset<T, CandidateVoteUpdateArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more CandidateVotes.
     * @param {CandidateVoteDeleteManyArgs} args - Arguments to filter CandidateVotes to delete.
     * @example
     * // Delete a few CandidateVotes
     * const { count } = await prisma.candidateVote.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateVoteDeleteManyArgs>(args?: SelectSubset<T, CandidateVoteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more CandidateVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many CandidateVotes
     * const candidateVote = await prisma.candidateVote.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateVoteUpdateManyArgs>(args: SelectSubset<T, CandidateVoteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one CandidateVote.
     * @param {CandidateVoteUpsertArgs} args - Arguments to update or create a CandidateVote.
     * @example
     * // Update or create a CandidateVote
     * const candidateVote = await prisma.candidateVote.upsert({
     *   create: {
     *     // ... data to create a CandidateVote
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the CandidateVote we want to update
     *   }
     * })
     */
    upsert<T extends CandidateVoteUpsertArgs>(args: SelectSubset<T, CandidateVoteUpsertArgs<ExtArgs>>): Prisma__CandidateVoteClient<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of CandidateVotes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteCountArgs} args - Arguments to filter CandidateVotes to count.
     * @example
     * // Count the number of CandidateVotes
     * const count = await prisma.candidateVote.count({
     *   where: {
     *     // ... the filter for the CandidateVotes we want to count
     *   }
     * })
    **/
    count<T extends CandidateVoteCountArgs>(
      args?: Subset<T, CandidateVoteCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateVoteCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a CandidateVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidateVoteAggregateArgs>(args: Subset<T, CandidateVoteAggregateArgs>): Prisma.PrismaPromise<GetCandidateVoteAggregateType<T>>

    /**
     * Group by CandidateVote.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateVoteGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidateVoteGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateVoteGroupByArgs['orderBy'] }
        : { orderBy?: CandidateVoteGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidateVoteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateVoteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the CandidateVote model
   */
  readonly fields: CandidateVoteFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for CandidateVote.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateVoteClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    transmission<T extends TransmissionReportDefaultArgs<ExtArgs> = {}>(args?: Subset<T, TransmissionReportDefaultArgs<ExtArgs>>): Prisma__TransmissionReportClient<$Result.GetResult<Prisma.$TransmissionReportPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    candidate<T extends CandidateDefaultArgs<ExtArgs> = {}>(args?: Subset<T, CandidateDefaultArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the CandidateVote model
   */ 
  interface CandidateVoteFieldRefs {
    readonly id: FieldRef<"CandidateVote", 'String'>
    readonly votes: FieldRef<"CandidateVote", 'Int'>
    readonly transmissionId: FieldRef<"CandidateVote", 'String'>
    readonly candidateId: FieldRef<"CandidateVote", 'String'>
  }
    

  // Custom InputTypes
  /**
   * CandidateVote findUnique
   */
  export type CandidateVoteFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter, which CandidateVote to fetch.
     */
    where: CandidateVoteWhereUniqueInput
  }

  /**
   * CandidateVote findUniqueOrThrow
   */
  export type CandidateVoteFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter, which CandidateVote to fetch.
     */
    where: CandidateVoteWhereUniqueInput
  }

  /**
   * CandidateVote findFirst
   */
  export type CandidateVoteFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter, which CandidateVote to fetch.
     */
    where?: CandidateVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateVotes to fetch.
     */
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateVotes.
     */
    cursor?: CandidateVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateVotes.
     */
    distinct?: CandidateVoteScalarFieldEnum | CandidateVoteScalarFieldEnum[]
  }

  /**
   * CandidateVote findFirstOrThrow
   */
  export type CandidateVoteFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter, which CandidateVote to fetch.
     */
    where?: CandidateVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateVotes to fetch.
     */
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for CandidateVotes.
     */
    cursor?: CandidateVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateVotes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of CandidateVotes.
     */
    distinct?: CandidateVoteScalarFieldEnum | CandidateVoteScalarFieldEnum[]
  }

  /**
   * CandidateVote findMany
   */
  export type CandidateVoteFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter, which CandidateVotes to fetch.
     */
    where?: CandidateVoteWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of CandidateVotes to fetch.
     */
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing CandidateVotes.
     */
    cursor?: CandidateVoteWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` CandidateVotes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` CandidateVotes.
     */
    skip?: number
    distinct?: CandidateVoteScalarFieldEnum | CandidateVoteScalarFieldEnum[]
  }

  /**
   * CandidateVote create
   */
  export type CandidateVoteCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * The data needed to create a CandidateVote.
     */
    data: XOR<CandidateVoteCreateInput, CandidateVoteUncheckedCreateInput>
  }

  /**
   * CandidateVote createMany
   */
  export type CandidateVoteCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many CandidateVotes.
     */
    data: CandidateVoteCreateManyInput | CandidateVoteCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * CandidateVote createManyAndReturn
   */
  export type CandidateVoteCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many CandidateVotes.
     */
    data: CandidateVoteCreateManyInput | CandidateVoteCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * CandidateVote update
   */
  export type CandidateVoteUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * The data needed to update a CandidateVote.
     */
    data: XOR<CandidateVoteUpdateInput, CandidateVoteUncheckedUpdateInput>
    /**
     * Choose, which CandidateVote to update.
     */
    where: CandidateVoteWhereUniqueInput
  }

  /**
   * CandidateVote updateMany
   */
  export type CandidateVoteUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update CandidateVotes.
     */
    data: XOR<CandidateVoteUpdateManyMutationInput, CandidateVoteUncheckedUpdateManyInput>
    /**
     * Filter which CandidateVotes to update
     */
    where?: CandidateVoteWhereInput
  }

  /**
   * CandidateVote upsert
   */
  export type CandidateVoteUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * The filter to search for the CandidateVote to update in case it exists.
     */
    where: CandidateVoteWhereUniqueInput
    /**
     * In case the CandidateVote found by the `where` argument doesn't exist, create a new CandidateVote with this data.
     */
    create: XOR<CandidateVoteCreateInput, CandidateVoteUncheckedCreateInput>
    /**
     * In case the CandidateVote was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateVoteUpdateInput, CandidateVoteUncheckedUpdateInput>
  }

  /**
   * CandidateVote delete
   */
  export type CandidateVoteDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    /**
     * Filter which CandidateVote to delete.
     */
    where: CandidateVoteWhereUniqueInput
  }

  /**
   * CandidateVote deleteMany
   */
  export type CandidateVoteDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which CandidateVotes to delete
     */
    where?: CandidateVoteWhereInput
  }

  /**
   * CandidateVote without action
   */
  export type CandidateVoteDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
  }


  /**
   * Model Candidate
   */

  export type AggregateCandidate = {
    _count: CandidateCountAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  export type CandidateMinAggregateOutputType = {
    id: string | null
    name: string | null
    party: string | null
    createdAt: Date | null
  }

  export type CandidateMaxAggregateOutputType = {
    id: string | null
    name: string | null
    party: string | null
    createdAt: Date | null
  }

  export type CandidateCountAggregateOutputType = {
    id: number
    name: number
    party: number
    createdAt: number
    _all: number
  }


  export type CandidateMinAggregateInputType = {
    id?: true
    name?: true
    party?: true
    createdAt?: true
  }

  export type CandidateMaxAggregateInputType = {
    id?: true
    name?: true
    party?: true
    createdAt?: true
  }

  export type CandidateCountAggregateInputType = {
    id?: true
    name?: true
    party?: true
    createdAt?: true
    _all?: true
  }

  export type CandidateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidate to aggregate.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Candidates
    **/
    _count?: true | CandidateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CandidateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CandidateMaxAggregateInputType
  }

  export type GetCandidateAggregateType<T extends CandidateAggregateArgs> = {
        [P in keyof T & keyof AggregateCandidate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCandidate[P]>
      : GetScalarType<T[P], AggregateCandidate[P]>
  }




  export type CandidateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CandidateWhereInput
    orderBy?: CandidateOrderByWithAggregationInput | CandidateOrderByWithAggregationInput[]
    by: CandidateScalarFieldEnum[] | CandidateScalarFieldEnum
    having?: CandidateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CandidateCountAggregateInputType | true
    _min?: CandidateMinAggregateInputType
    _max?: CandidateMaxAggregateInputType
  }

  export type CandidateGroupByOutputType = {
    id: string
    name: string
    party: string
    createdAt: Date
    _count: CandidateCountAggregateOutputType | null
    _min: CandidateMinAggregateOutputType | null
    _max: CandidateMaxAggregateOutputType | null
  }

  type GetCandidateGroupByPayload<T extends CandidateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CandidateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CandidateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CandidateGroupByOutputType[P]>
            : GetScalarType<T[P], CandidateGroupByOutputType[P]>
        }
      >
    >


  export type CandidateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    party?: boolean
    createdAt?: boolean
    votingResults?: boolean | Candidate$votingResultsArgs<ExtArgs>
    candidateVotes?: boolean | Candidate$candidateVotesArgs<ExtArgs>
    elections?: boolean | Candidate$electionsArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    party?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["candidate"]>

  export type CandidateSelectScalar = {
    id?: boolean
    name?: boolean
    party?: boolean
    createdAt?: boolean
  }

  export type CandidateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    votingResults?: boolean | Candidate$votingResultsArgs<ExtArgs>
    candidateVotes?: boolean | Candidate$candidateVotesArgs<ExtArgs>
    elections?: boolean | Candidate$electionsArgs<ExtArgs>
    _count?: boolean | CandidateCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type CandidateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $CandidatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Candidate"
    objects: {
      votingResults: Prisma.$VotingResultPayload<ExtArgs>[]
      candidateVotes: Prisma.$CandidateVotePayload<ExtArgs>[]
      elections: Prisma.$ElectionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      party: string
      createdAt: Date
    }, ExtArgs["result"]["candidate"]>
    composites: {}
  }

  type CandidateGetPayload<S extends boolean | null | undefined | CandidateDefaultArgs> = $Result.GetResult<Prisma.$CandidatePayload, S>

  type CandidateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CandidateFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CandidateCountAggregateInputType | true
    }

  export interface CandidateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Candidate'], meta: { name: 'Candidate' } }
    /**
     * Find zero or one Candidate that matches the filter.
     * @param {CandidateFindUniqueArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CandidateFindUniqueArgs>(args: SelectSubset<T, CandidateFindUniqueArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Candidate that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CandidateFindUniqueOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CandidateFindUniqueOrThrowArgs>(args: SelectSubset<T, CandidateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Candidate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CandidateFindFirstArgs>(args?: SelectSubset<T, CandidateFindFirstArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Candidate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindFirstOrThrowArgs} args - Arguments to find a Candidate
     * @example
     * // Get one Candidate
     * const candidate = await prisma.candidate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CandidateFindFirstOrThrowArgs>(args?: SelectSubset<T, CandidateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Candidates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Candidates
     * const candidates = await prisma.candidate.findMany()
     * 
     * // Get first 10 Candidates
     * const candidates = await prisma.candidate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const candidateWithIdOnly = await prisma.candidate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CandidateFindManyArgs>(args?: SelectSubset<T, CandidateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Candidate.
     * @param {CandidateCreateArgs} args - Arguments to create a Candidate.
     * @example
     * // Create one Candidate
     * const Candidate = await prisma.candidate.create({
     *   data: {
     *     // ... data to create a Candidate
     *   }
     * })
     * 
     */
    create<T extends CandidateCreateArgs>(args: SelectSubset<T, CandidateCreateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Candidates.
     * @param {CandidateCreateManyArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CandidateCreateManyArgs>(args?: SelectSubset<T, CandidateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Candidates and returns the data saved in the database.
     * @param {CandidateCreateManyAndReturnArgs} args - Arguments to create many Candidates.
     * @example
     * // Create many Candidates
     * const candidate = await prisma.candidate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Candidates and only return the `id`
     * const candidateWithIdOnly = await prisma.candidate.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CandidateCreateManyAndReturnArgs>(args?: SelectSubset<T, CandidateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Candidate.
     * @param {CandidateDeleteArgs} args - Arguments to delete one Candidate.
     * @example
     * // Delete one Candidate
     * const Candidate = await prisma.candidate.delete({
     *   where: {
     *     // ... filter to delete one Candidate
     *   }
     * })
     * 
     */
    delete<T extends CandidateDeleteArgs>(args: SelectSubset<T, CandidateDeleteArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Candidate.
     * @param {CandidateUpdateArgs} args - Arguments to update one Candidate.
     * @example
     * // Update one Candidate
     * const candidate = await prisma.candidate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CandidateUpdateArgs>(args: SelectSubset<T, CandidateUpdateArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Candidates.
     * @param {CandidateDeleteManyArgs} args - Arguments to filter Candidates to delete.
     * @example
     * // Delete a few Candidates
     * const { count } = await prisma.candidate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CandidateDeleteManyArgs>(args?: SelectSubset<T, CandidateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Candidates
     * const candidate = await prisma.candidate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CandidateUpdateManyArgs>(args: SelectSubset<T, CandidateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Candidate.
     * @param {CandidateUpsertArgs} args - Arguments to update or create a Candidate.
     * @example
     * // Update or create a Candidate
     * const candidate = await prisma.candidate.upsert({
     *   create: {
     *     // ... data to create a Candidate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Candidate we want to update
     *   }
     * })
     */
    upsert<T extends CandidateUpsertArgs>(args: SelectSubset<T, CandidateUpsertArgs<ExtArgs>>): Prisma__CandidateClient<$Result.GetResult<Prisma.$CandidatePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Candidates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateCountArgs} args - Arguments to filter Candidates to count.
     * @example
     * // Count the number of Candidates
     * const count = await prisma.candidate.count({
     *   where: {
     *     // ... the filter for the Candidates we want to count
     *   }
     * })
    **/
    count<T extends CandidateCountArgs>(
      args?: Subset<T, CandidateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CandidateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CandidateAggregateArgs>(args: Subset<T, CandidateAggregateArgs>): Prisma.PrismaPromise<GetCandidateAggregateType<T>>

    /**
     * Group by Candidate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CandidateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CandidateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CandidateGroupByArgs['orderBy'] }
        : { orderBy?: CandidateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CandidateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCandidateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Candidate model
   */
  readonly fields: CandidateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Candidate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CandidateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    votingResults<T extends Candidate$votingResultsArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$votingResultsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$VotingResultPayload<ExtArgs>, T, "findMany"> | Null>
    candidateVotes<T extends Candidate$candidateVotesArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$candidateVotesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CandidateVotePayload<ExtArgs>, T, "findMany"> | Null>
    elections<T extends Candidate$electionsArgs<ExtArgs> = {}>(args?: Subset<T, Candidate$electionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ElectionPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Candidate model
   */ 
  interface CandidateFieldRefs {
    readonly id: FieldRef<"Candidate", 'String'>
    readonly name: FieldRef<"Candidate", 'String'>
    readonly party: FieldRef<"Candidate", 'String'>
    readonly createdAt: FieldRef<"Candidate", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Candidate findUnique
   */
  export type CandidateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findUniqueOrThrow
   */
  export type CandidateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate findFirst
   */
  export type CandidateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findFirstOrThrow
   */
  export type CandidateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidate to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Candidates.
     */
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate findMany
   */
  export type CandidateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter, which Candidates to fetch.
     */
    where?: CandidateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Candidates to fetch.
     */
    orderBy?: CandidateOrderByWithRelationInput | CandidateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Candidates.
     */
    cursor?: CandidateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Candidates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Candidates.
     */
    skip?: number
    distinct?: CandidateScalarFieldEnum | CandidateScalarFieldEnum[]
  }

  /**
   * Candidate create
   */
  export type CandidateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to create a Candidate.
     */
    data: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
  }

  /**
   * Candidate createMany
   */
  export type CandidateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidate createManyAndReturn
   */
  export type CandidateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Candidates.
     */
    data: CandidateCreateManyInput | CandidateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Candidate update
   */
  export type CandidateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The data needed to update a Candidate.
     */
    data: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
    /**
     * Choose, which Candidate to update.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate updateMany
   */
  export type CandidateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Candidates.
     */
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyInput>
    /**
     * Filter which Candidates to update
     */
    where?: CandidateWhereInput
  }

  /**
   * Candidate upsert
   */
  export type CandidateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * The filter to search for the Candidate to update in case it exists.
     */
    where: CandidateWhereUniqueInput
    /**
     * In case the Candidate found by the `where` argument doesn't exist, create a new Candidate with this data.
     */
    create: XOR<CandidateCreateInput, CandidateUncheckedCreateInput>
    /**
     * In case the Candidate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CandidateUpdateInput, CandidateUncheckedUpdateInput>
  }

  /**
   * Candidate delete
   */
  export type CandidateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
    /**
     * Filter which Candidate to delete.
     */
    where: CandidateWhereUniqueInput
  }

  /**
   * Candidate deleteMany
   */
  export type CandidateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Candidates to delete
     */
    where?: CandidateWhereInput
  }

  /**
   * Candidate.votingResults
   */
  export type Candidate$votingResultsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VotingResult
     */
    select?: VotingResultSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: VotingResultInclude<ExtArgs> | null
    where?: VotingResultWhereInput
    orderBy?: VotingResultOrderByWithRelationInput | VotingResultOrderByWithRelationInput[]
    cursor?: VotingResultWhereUniqueInput
    take?: number
    skip?: number
    distinct?: VotingResultScalarFieldEnum | VotingResultScalarFieldEnum[]
  }

  /**
   * Candidate.candidateVotes
   */
  export type Candidate$candidateVotesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the CandidateVote
     */
    select?: CandidateVoteSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateVoteInclude<ExtArgs> | null
    where?: CandidateVoteWhereInput
    orderBy?: CandidateVoteOrderByWithRelationInput | CandidateVoteOrderByWithRelationInput[]
    cursor?: CandidateVoteWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CandidateVoteScalarFieldEnum | CandidateVoteScalarFieldEnum[]
  }

  /**
   * Candidate.elections
   */
  export type Candidate$electionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Election
     */
    select?: ElectionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ElectionInclude<ExtArgs> | null
    where?: ElectionWhereInput
    orderBy?: ElectionOrderByWithRelationInput | ElectionOrderByWithRelationInput[]
    cursor?: ElectionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ElectionScalarFieldEnum | ElectionScalarFieldEnum[]
  }

  /**
   * Candidate without action
   */
  export type CandidateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Candidate
     */
    select?: CandidateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CandidateInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const ElectionScalarFieldEnum: {
    id: 'id',
    title: 'title',
    date: 'date',
    isActive: 'isActive'
  };

  export type ElectionScalarFieldEnum = (typeof ElectionScalarFieldEnum)[keyof typeof ElectionScalarFieldEnum]


  export const VotingMachineScalarFieldEnum: {
    id: 'id',
    fingerprint: 'fingerprint',
    createdAt: 'createdAt',
    tableId: 'tableId'
  };

  export type VotingMachineScalarFieldEnum = (typeof VotingMachineScalarFieldEnum)[keyof typeof VotingMachineScalarFieldEnum]


  export const VotingTableScalarFieldEnum: {
    id: 'id',
    description: 'description',
    createdAt: 'createdAt',
    votingCenterId: 'votingCenterId'
  };

  export type VotingTableScalarFieldEnum = (typeof VotingTableScalarFieldEnum)[keyof typeof VotingTableScalarFieldEnum]


  export const VotingCenterScalarFieldEnum: {
    id: 'id',
    description: 'description',
    createdAt: 'createdAt',
    municipalityId: 'municipalityId'
  };

  export type VotingCenterScalarFieldEnum = (typeof VotingCenterScalarFieldEnum)[keyof typeof VotingCenterScalarFieldEnum]


  export const VotingMunicipalityScalarFieldEnum: {
    id: 'id',
    description: 'description',
    createdAt: 'createdAt',
    votingStateId: 'votingStateId'
  };

  export type VotingMunicipalityScalarFieldEnum = (typeof VotingMunicipalityScalarFieldEnum)[keyof typeof VotingMunicipalityScalarFieldEnum]


  export const VotingStateScalarFieldEnum: {
    id: 'id',
    description: 'description',
    createdAt: 'createdAt'
  };

  export type VotingStateScalarFieldEnum = (typeof VotingStateScalarFieldEnum)[keyof typeof VotingStateScalarFieldEnum]


  export const VotingResultScalarFieldEnum: {
    id: 'id',
    timestamp: 'timestamp',
    totalVotes: 'totalVotes',
    candidateId: 'candidateId',
    machineId: 'machineId',
    electionId: 'electionId'
  };

  export type VotingResultScalarFieldEnum = (typeof VotingResultScalarFieldEnum)[keyof typeof VotingResultScalarFieldEnum]


  export const TransmissionReportScalarFieldEnum: {
    id: 'id',
    createdAt: 'createdAt',
    totalVoters: 'totalVoters',
    blankVotes: 'blankVotes',
    nullVotes: 'nullVotes',
    hashSignature: 'hashSignature',
    status: 'status',
    machineId: 'machineId',
    electionId: 'electionId'
  };

  export type TransmissionReportScalarFieldEnum = (typeof TransmissionReportScalarFieldEnum)[keyof typeof TransmissionReportScalarFieldEnum]


  export const CandidateVoteScalarFieldEnum: {
    id: 'id',
    votes: 'votes',
    transmissionId: 'transmissionId',
    candidateId: 'candidateId'
  };

  export type CandidateVoteScalarFieldEnum = (typeof CandidateVoteScalarFieldEnum)[keyof typeof CandidateVoteScalarFieldEnum]


  export const CandidateScalarFieldEnum: {
    id: 'id',
    name: 'name',
    party: 'party',
    createdAt: 'createdAt'
  };

  export type CandidateScalarFieldEnum = (typeof CandidateScalarFieldEnum)[keyof typeof CandidateScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type ElectionWhereInput = {
    AND?: ElectionWhereInput | ElectionWhereInput[]
    OR?: ElectionWhereInput[]
    NOT?: ElectionWhereInput | ElectionWhereInput[]
    id?: StringFilter<"Election"> | string
    title?: StringFilter<"Election"> | string
    date?: DateTimeFilter<"Election"> | Date | string
    isActive?: BoolFilter<"Election"> | boolean
    results?: VotingResultListRelationFilter
    transmissions?: TransmissionReportListRelationFilter
    candidates?: CandidateListRelationFilter
  }

  export type ElectionOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    date?: SortOrder
    isActive?: SortOrder
    results?: VotingResultOrderByRelationAggregateInput
    transmissions?: TransmissionReportOrderByRelationAggregateInput
    candidates?: CandidateOrderByRelationAggregateInput
  }

  export type ElectionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: ElectionWhereInput | ElectionWhereInput[]
    OR?: ElectionWhereInput[]
    NOT?: ElectionWhereInput | ElectionWhereInput[]
    title?: StringFilter<"Election"> | string
    date?: DateTimeFilter<"Election"> | Date | string
    isActive?: BoolFilter<"Election"> | boolean
    results?: VotingResultListRelationFilter
    transmissions?: TransmissionReportListRelationFilter
    candidates?: CandidateListRelationFilter
  }, "id">

  export type ElectionOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    date?: SortOrder
    isActive?: SortOrder
    _count?: ElectionCountOrderByAggregateInput
    _max?: ElectionMaxOrderByAggregateInput
    _min?: ElectionMinOrderByAggregateInput
  }

  export type ElectionScalarWhereWithAggregatesInput = {
    AND?: ElectionScalarWhereWithAggregatesInput | ElectionScalarWhereWithAggregatesInput[]
    OR?: ElectionScalarWhereWithAggregatesInput[]
    NOT?: ElectionScalarWhereWithAggregatesInput | ElectionScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Election"> | string
    title?: StringWithAggregatesFilter<"Election"> | string
    date?: DateTimeWithAggregatesFilter<"Election"> | Date | string
    isActive?: BoolWithAggregatesFilter<"Election"> | boolean
  }

  export type VotingMachineWhereInput = {
    AND?: VotingMachineWhereInput | VotingMachineWhereInput[]
    OR?: VotingMachineWhereInput[]
    NOT?: VotingMachineWhereInput | VotingMachineWhereInput[]
    id?: StringFilter<"VotingMachine"> | string
    fingerprint?: StringFilter<"VotingMachine"> | string
    createdAt?: DateTimeFilter<"VotingMachine"> | Date | string
    tableId?: StringFilter<"VotingMachine"> | string
    table?: XOR<VotingTableRelationFilter, VotingTableWhereInput>
    votingResults?: VotingResultListRelationFilter
    transmissions?: TransmissionReportListRelationFilter
  }

  export type VotingMachineOrderByWithRelationInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    createdAt?: SortOrder
    tableId?: SortOrder
    table?: VotingTableOrderByWithRelationInput
    votingResults?: VotingResultOrderByRelationAggregateInput
    transmissions?: TransmissionReportOrderByRelationAggregateInput
  }

  export type VotingMachineWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    fingerprint?: string
    tableId?: string
    AND?: VotingMachineWhereInput | VotingMachineWhereInput[]
    OR?: VotingMachineWhereInput[]
    NOT?: VotingMachineWhereInput | VotingMachineWhereInput[]
    createdAt?: DateTimeFilter<"VotingMachine"> | Date | string
    table?: XOR<VotingTableRelationFilter, VotingTableWhereInput>
    votingResults?: VotingResultListRelationFilter
    transmissions?: TransmissionReportListRelationFilter
  }, "id" | "fingerprint" | "tableId">

  export type VotingMachineOrderByWithAggregationInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    createdAt?: SortOrder
    tableId?: SortOrder
    _count?: VotingMachineCountOrderByAggregateInput
    _max?: VotingMachineMaxOrderByAggregateInput
    _min?: VotingMachineMinOrderByAggregateInput
  }

  export type VotingMachineScalarWhereWithAggregatesInput = {
    AND?: VotingMachineScalarWhereWithAggregatesInput | VotingMachineScalarWhereWithAggregatesInput[]
    OR?: VotingMachineScalarWhereWithAggregatesInput[]
    NOT?: VotingMachineScalarWhereWithAggregatesInput | VotingMachineScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingMachine"> | string
    fingerprint?: StringWithAggregatesFilter<"VotingMachine"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VotingMachine"> | Date | string
    tableId?: StringWithAggregatesFilter<"VotingMachine"> | string
  }

  export type VotingTableWhereInput = {
    AND?: VotingTableWhereInput | VotingTableWhereInput[]
    OR?: VotingTableWhereInput[]
    NOT?: VotingTableWhereInput | VotingTableWhereInput[]
    id?: StringFilter<"VotingTable"> | string
    description?: StringFilter<"VotingTable"> | string
    createdAt?: DateTimeFilter<"VotingTable"> | Date | string
    votingCenterId?: StringFilter<"VotingTable"> | string
    machine?: XOR<VotingMachineNullableRelationFilter, VotingMachineWhereInput> | null
    votingCenter?: XOR<VotingCenterRelationFilter, VotingCenterWhereInput>
  }

  export type VotingTableOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingCenterId?: SortOrder
    machine?: VotingMachineOrderByWithRelationInput
    votingCenter?: VotingCenterOrderByWithRelationInput
  }

  export type VotingTableWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VotingTableWhereInput | VotingTableWhereInput[]
    OR?: VotingTableWhereInput[]
    NOT?: VotingTableWhereInput | VotingTableWhereInput[]
    description?: StringFilter<"VotingTable"> | string
    createdAt?: DateTimeFilter<"VotingTable"> | Date | string
    votingCenterId?: StringFilter<"VotingTable"> | string
    machine?: XOR<VotingMachineNullableRelationFilter, VotingMachineWhereInput> | null
    votingCenter?: XOR<VotingCenterRelationFilter, VotingCenterWhereInput>
  }, "id">

  export type VotingTableOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingCenterId?: SortOrder
    _count?: VotingTableCountOrderByAggregateInput
    _max?: VotingTableMaxOrderByAggregateInput
    _min?: VotingTableMinOrderByAggregateInput
  }

  export type VotingTableScalarWhereWithAggregatesInput = {
    AND?: VotingTableScalarWhereWithAggregatesInput | VotingTableScalarWhereWithAggregatesInput[]
    OR?: VotingTableScalarWhereWithAggregatesInput[]
    NOT?: VotingTableScalarWhereWithAggregatesInput | VotingTableScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingTable"> | string
    description?: StringWithAggregatesFilter<"VotingTable"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VotingTable"> | Date | string
    votingCenterId?: StringWithAggregatesFilter<"VotingTable"> | string
  }

  export type VotingCenterWhereInput = {
    AND?: VotingCenterWhereInput | VotingCenterWhereInput[]
    OR?: VotingCenterWhereInput[]
    NOT?: VotingCenterWhereInput | VotingCenterWhereInput[]
    id?: StringFilter<"VotingCenter"> | string
    description?: StringFilter<"VotingCenter"> | string
    createdAt?: DateTimeFilter<"VotingCenter"> | Date | string
    municipalityId?: StringFilter<"VotingCenter"> | string
    votingTables?: VotingTableListRelationFilter
    municipality?: XOR<VotingMunicipalityRelationFilter, VotingMunicipalityWhereInput>
  }

  export type VotingCenterOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    municipalityId?: SortOrder
    votingTables?: VotingTableOrderByRelationAggregateInput
    municipality?: VotingMunicipalityOrderByWithRelationInput
  }

  export type VotingCenterWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    description?: string
    AND?: VotingCenterWhereInput | VotingCenterWhereInput[]
    OR?: VotingCenterWhereInput[]
    NOT?: VotingCenterWhereInput | VotingCenterWhereInput[]
    createdAt?: DateTimeFilter<"VotingCenter"> | Date | string
    municipalityId?: StringFilter<"VotingCenter"> | string
    votingTables?: VotingTableListRelationFilter
    municipality?: XOR<VotingMunicipalityRelationFilter, VotingMunicipalityWhereInput>
  }, "id" | "description">

  export type VotingCenterOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    municipalityId?: SortOrder
    _count?: VotingCenterCountOrderByAggregateInput
    _max?: VotingCenterMaxOrderByAggregateInput
    _min?: VotingCenterMinOrderByAggregateInput
  }

  export type VotingCenterScalarWhereWithAggregatesInput = {
    AND?: VotingCenterScalarWhereWithAggregatesInput | VotingCenterScalarWhereWithAggregatesInput[]
    OR?: VotingCenterScalarWhereWithAggregatesInput[]
    NOT?: VotingCenterScalarWhereWithAggregatesInput | VotingCenterScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingCenter"> | string
    description?: StringWithAggregatesFilter<"VotingCenter"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VotingCenter"> | Date | string
    municipalityId?: StringWithAggregatesFilter<"VotingCenter"> | string
  }

  export type VotingMunicipalityWhereInput = {
    AND?: VotingMunicipalityWhereInput | VotingMunicipalityWhereInput[]
    OR?: VotingMunicipalityWhereInput[]
    NOT?: VotingMunicipalityWhereInput | VotingMunicipalityWhereInput[]
    id?: StringFilter<"VotingMunicipality"> | string
    description?: StringFilter<"VotingMunicipality"> | string
    createdAt?: DateTimeFilter<"VotingMunicipality"> | Date | string
    votingStateId?: StringFilter<"VotingMunicipality"> | string
    votingCenters?: VotingCenterListRelationFilter
    votingState?: XOR<VotingStateRelationFilter, VotingStateWhereInput>
  }

  export type VotingMunicipalityOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingStateId?: SortOrder
    votingCenters?: VotingCenterOrderByRelationAggregateInput
    votingState?: VotingStateOrderByWithRelationInput
  }

  export type VotingMunicipalityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    description?: string
    AND?: VotingMunicipalityWhereInput | VotingMunicipalityWhereInput[]
    OR?: VotingMunicipalityWhereInput[]
    NOT?: VotingMunicipalityWhereInput | VotingMunicipalityWhereInput[]
    createdAt?: DateTimeFilter<"VotingMunicipality"> | Date | string
    votingStateId?: StringFilter<"VotingMunicipality"> | string
    votingCenters?: VotingCenterListRelationFilter
    votingState?: XOR<VotingStateRelationFilter, VotingStateWhereInput>
  }, "id" | "description">

  export type VotingMunicipalityOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingStateId?: SortOrder
    _count?: VotingMunicipalityCountOrderByAggregateInput
    _max?: VotingMunicipalityMaxOrderByAggregateInput
    _min?: VotingMunicipalityMinOrderByAggregateInput
  }

  export type VotingMunicipalityScalarWhereWithAggregatesInput = {
    AND?: VotingMunicipalityScalarWhereWithAggregatesInput | VotingMunicipalityScalarWhereWithAggregatesInput[]
    OR?: VotingMunicipalityScalarWhereWithAggregatesInput[]
    NOT?: VotingMunicipalityScalarWhereWithAggregatesInput | VotingMunicipalityScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingMunicipality"> | string
    description?: StringWithAggregatesFilter<"VotingMunicipality"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VotingMunicipality"> | Date | string
    votingStateId?: StringWithAggregatesFilter<"VotingMunicipality"> | string
  }

  export type VotingStateWhereInput = {
    AND?: VotingStateWhereInput | VotingStateWhereInput[]
    OR?: VotingStateWhereInput[]
    NOT?: VotingStateWhereInput | VotingStateWhereInput[]
    id?: StringFilter<"VotingState"> | string
    description?: StringFilter<"VotingState"> | string
    createdAt?: DateTimeFilter<"VotingState"> | Date | string
    votingMunicipalities?: VotingMunicipalityListRelationFilter
  }

  export type VotingStateOrderByWithRelationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingMunicipalities?: VotingMunicipalityOrderByRelationAggregateInput
  }

  export type VotingStateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    description?: string
    AND?: VotingStateWhereInput | VotingStateWhereInput[]
    OR?: VotingStateWhereInput[]
    NOT?: VotingStateWhereInput | VotingStateWhereInput[]
    createdAt?: DateTimeFilter<"VotingState"> | Date | string
    votingMunicipalities?: VotingMunicipalityListRelationFilter
  }, "id" | "description">

  export type VotingStateOrderByWithAggregationInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    _count?: VotingStateCountOrderByAggregateInput
    _max?: VotingStateMaxOrderByAggregateInput
    _min?: VotingStateMinOrderByAggregateInput
  }

  export type VotingStateScalarWhereWithAggregatesInput = {
    AND?: VotingStateScalarWhereWithAggregatesInput | VotingStateScalarWhereWithAggregatesInput[]
    OR?: VotingStateScalarWhereWithAggregatesInput[]
    NOT?: VotingStateScalarWhereWithAggregatesInput | VotingStateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingState"> | string
    description?: StringWithAggregatesFilter<"VotingState"> | string
    createdAt?: DateTimeWithAggregatesFilter<"VotingState"> | Date | string
  }

  export type VotingResultWhereInput = {
    AND?: VotingResultWhereInput | VotingResultWhereInput[]
    OR?: VotingResultWhereInput[]
    NOT?: VotingResultWhereInput | VotingResultWhereInput[]
    id?: StringFilter<"VotingResult"> | string
    timestamp?: DateTimeFilter<"VotingResult"> | Date | string
    totalVotes?: IntFilter<"VotingResult"> | number
    candidateId?: StringNullableFilter<"VotingResult"> | string | null
    machineId?: StringFilter<"VotingResult"> | string
    electionId?: StringFilter<"VotingResult"> | string
    candidate?: XOR<CandidateNullableRelationFilter, CandidateWhereInput> | null
    votingMachine?: XOR<VotingMachineRelationFilter, VotingMachineWhereInput>
    election?: XOR<ElectionRelationFilter, ElectionWhereInput>
  }

  export type VotingResultOrderByWithRelationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    totalVotes?: SortOrder
    candidateId?: SortOrderInput | SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
    candidate?: CandidateOrderByWithRelationInput
    votingMachine?: VotingMachineOrderByWithRelationInput
    election?: ElectionOrderByWithRelationInput
  }

  export type VotingResultWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: VotingResultWhereInput | VotingResultWhereInput[]
    OR?: VotingResultWhereInput[]
    NOT?: VotingResultWhereInput | VotingResultWhereInput[]
    timestamp?: DateTimeFilter<"VotingResult"> | Date | string
    totalVotes?: IntFilter<"VotingResult"> | number
    candidateId?: StringNullableFilter<"VotingResult"> | string | null
    machineId?: StringFilter<"VotingResult"> | string
    electionId?: StringFilter<"VotingResult"> | string
    candidate?: XOR<CandidateNullableRelationFilter, CandidateWhereInput> | null
    votingMachine?: XOR<VotingMachineRelationFilter, VotingMachineWhereInput>
    election?: XOR<ElectionRelationFilter, ElectionWhereInput>
  }, "id">

  export type VotingResultOrderByWithAggregationInput = {
    id?: SortOrder
    timestamp?: SortOrder
    totalVotes?: SortOrder
    candidateId?: SortOrderInput | SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
    _count?: VotingResultCountOrderByAggregateInput
    _avg?: VotingResultAvgOrderByAggregateInput
    _max?: VotingResultMaxOrderByAggregateInput
    _min?: VotingResultMinOrderByAggregateInput
    _sum?: VotingResultSumOrderByAggregateInput
  }

  export type VotingResultScalarWhereWithAggregatesInput = {
    AND?: VotingResultScalarWhereWithAggregatesInput | VotingResultScalarWhereWithAggregatesInput[]
    OR?: VotingResultScalarWhereWithAggregatesInput[]
    NOT?: VotingResultScalarWhereWithAggregatesInput | VotingResultScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"VotingResult"> | string
    timestamp?: DateTimeWithAggregatesFilter<"VotingResult"> | Date | string
    totalVotes?: IntWithAggregatesFilter<"VotingResult"> | number
    candidateId?: StringNullableWithAggregatesFilter<"VotingResult"> | string | null
    machineId?: StringWithAggregatesFilter<"VotingResult"> | string
    electionId?: StringWithAggregatesFilter<"VotingResult"> | string
  }

  export type TransmissionReportWhereInput = {
    AND?: TransmissionReportWhereInput | TransmissionReportWhereInput[]
    OR?: TransmissionReportWhereInput[]
    NOT?: TransmissionReportWhereInput | TransmissionReportWhereInput[]
    id?: StringFilter<"TransmissionReport"> | string
    createdAt?: DateTimeFilter<"TransmissionReport"> | Date | string
    totalVoters?: IntFilter<"TransmissionReport"> | number
    blankVotes?: IntFilter<"TransmissionReport"> | number
    nullVotes?: IntFilter<"TransmissionReport"> | number
    hashSignature?: StringFilter<"TransmissionReport"> | string
    status?: StringFilter<"TransmissionReport"> | string
    machineId?: StringFilter<"TransmissionReport"> | string
    electionId?: StringFilter<"TransmissionReport"> | string
    votingMachine?: XOR<VotingMachineRelationFilter, VotingMachineWhereInput>
    election?: XOR<ElectionRelationFilter, ElectionWhereInput>
    candidateVotes?: CandidateVoteListRelationFilter
  }

  export type TransmissionReportOrderByWithRelationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
    hashSignature?: SortOrder
    status?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
    votingMachine?: VotingMachineOrderByWithRelationInput
    election?: ElectionOrderByWithRelationInput
    candidateVotes?: CandidateVoteOrderByRelationAggregateInput
  }

  export type TransmissionReportWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    machineId_electionId?: TransmissionReportMachineIdElectionIdCompoundUniqueInput
    AND?: TransmissionReportWhereInput | TransmissionReportWhereInput[]
    OR?: TransmissionReportWhereInput[]
    NOT?: TransmissionReportWhereInput | TransmissionReportWhereInput[]
    createdAt?: DateTimeFilter<"TransmissionReport"> | Date | string
    totalVoters?: IntFilter<"TransmissionReport"> | number
    blankVotes?: IntFilter<"TransmissionReport"> | number
    nullVotes?: IntFilter<"TransmissionReport"> | number
    hashSignature?: StringFilter<"TransmissionReport"> | string
    status?: StringFilter<"TransmissionReport"> | string
    machineId?: StringFilter<"TransmissionReport"> | string
    electionId?: StringFilter<"TransmissionReport"> | string
    votingMachine?: XOR<VotingMachineRelationFilter, VotingMachineWhereInput>
    election?: XOR<ElectionRelationFilter, ElectionWhereInput>
    candidateVotes?: CandidateVoteListRelationFilter
  }, "id" | "machineId_electionId">

  export type TransmissionReportOrderByWithAggregationInput = {
    id?: SortOrder
    createdAt?: SortOrder
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
    hashSignature?: SortOrder
    status?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
    _count?: TransmissionReportCountOrderByAggregateInput
    _avg?: TransmissionReportAvgOrderByAggregateInput
    _max?: TransmissionReportMaxOrderByAggregateInput
    _min?: TransmissionReportMinOrderByAggregateInput
    _sum?: TransmissionReportSumOrderByAggregateInput
  }

  export type TransmissionReportScalarWhereWithAggregatesInput = {
    AND?: TransmissionReportScalarWhereWithAggregatesInput | TransmissionReportScalarWhereWithAggregatesInput[]
    OR?: TransmissionReportScalarWhereWithAggregatesInput[]
    NOT?: TransmissionReportScalarWhereWithAggregatesInput | TransmissionReportScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"TransmissionReport"> | string
    createdAt?: DateTimeWithAggregatesFilter<"TransmissionReport"> | Date | string
    totalVoters?: IntWithAggregatesFilter<"TransmissionReport"> | number
    blankVotes?: IntWithAggregatesFilter<"TransmissionReport"> | number
    nullVotes?: IntWithAggregatesFilter<"TransmissionReport"> | number
    hashSignature?: StringWithAggregatesFilter<"TransmissionReport"> | string
    status?: StringWithAggregatesFilter<"TransmissionReport"> | string
    machineId?: StringWithAggregatesFilter<"TransmissionReport"> | string
    electionId?: StringWithAggregatesFilter<"TransmissionReport"> | string
  }

  export type CandidateVoteWhereInput = {
    AND?: CandidateVoteWhereInput | CandidateVoteWhereInput[]
    OR?: CandidateVoteWhereInput[]
    NOT?: CandidateVoteWhereInput | CandidateVoteWhereInput[]
    id?: StringFilter<"CandidateVote"> | string
    votes?: IntFilter<"CandidateVote"> | number
    transmissionId?: StringFilter<"CandidateVote"> | string
    candidateId?: StringFilter<"CandidateVote"> | string
    transmission?: XOR<TransmissionReportRelationFilter, TransmissionReportWhereInput>
    candidate?: XOR<CandidateRelationFilter, CandidateWhereInput>
  }

  export type CandidateVoteOrderByWithRelationInput = {
    id?: SortOrder
    votes?: SortOrder
    transmissionId?: SortOrder
    candidateId?: SortOrder
    transmission?: TransmissionReportOrderByWithRelationInput
    candidate?: CandidateOrderByWithRelationInput
  }

  export type CandidateVoteWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CandidateVoteWhereInput | CandidateVoteWhereInput[]
    OR?: CandidateVoteWhereInput[]
    NOT?: CandidateVoteWhereInput | CandidateVoteWhereInput[]
    votes?: IntFilter<"CandidateVote"> | number
    transmissionId?: StringFilter<"CandidateVote"> | string
    candidateId?: StringFilter<"CandidateVote"> | string
    transmission?: XOR<TransmissionReportRelationFilter, TransmissionReportWhereInput>
    candidate?: XOR<CandidateRelationFilter, CandidateWhereInput>
  }, "id">

  export type CandidateVoteOrderByWithAggregationInput = {
    id?: SortOrder
    votes?: SortOrder
    transmissionId?: SortOrder
    candidateId?: SortOrder
    _count?: CandidateVoteCountOrderByAggregateInput
    _avg?: CandidateVoteAvgOrderByAggregateInput
    _max?: CandidateVoteMaxOrderByAggregateInput
    _min?: CandidateVoteMinOrderByAggregateInput
    _sum?: CandidateVoteSumOrderByAggregateInput
  }

  export type CandidateVoteScalarWhereWithAggregatesInput = {
    AND?: CandidateVoteScalarWhereWithAggregatesInput | CandidateVoteScalarWhereWithAggregatesInput[]
    OR?: CandidateVoteScalarWhereWithAggregatesInput[]
    NOT?: CandidateVoteScalarWhereWithAggregatesInput | CandidateVoteScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"CandidateVote"> | string
    votes?: IntWithAggregatesFilter<"CandidateVote"> | number
    transmissionId?: StringWithAggregatesFilter<"CandidateVote"> | string
    candidateId?: StringWithAggregatesFilter<"CandidateVote"> | string
  }

  export type CandidateWhereInput = {
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    id?: StringFilter<"Candidate"> | string
    name?: StringFilter<"Candidate"> | string
    party?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    votingResults?: VotingResultListRelationFilter
    candidateVotes?: CandidateVoteListRelationFilter
    elections?: ElectionListRelationFilter
  }

  export type CandidateOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    party?: SortOrder
    createdAt?: SortOrder
    votingResults?: VotingResultOrderByRelationAggregateInput
    candidateVotes?: CandidateVoteOrderByRelationAggregateInput
    elections?: ElectionOrderByRelationAggregateInput
  }

  export type CandidateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: CandidateWhereInput | CandidateWhereInput[]
    OR?: CandidateWhereInput[]
    NOT?: CandidateWhereInput | CandidateWhereInput[]
    name?: StringFilter<"Candidate"> | string
    party?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
    votingResults?: VotingResultListRelationFilter
    candidateVotes?: CandidateVoteListRelationFilter
    elections?: ElectionListRelationFilter
  }, "id">

  export type CandidateOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    party?: SortOrder
    createdAt?: SortOrder
    _count?: CandidateCountOrderByAggregateInput
    _max?: CandidateMaxOrderByAggregateInput
    _min?: CandidateMinOrderByAggregateInput
  }

  export type CandidateScalarWhereWithAggregatesInput = {
    AND?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    OR?: CandidateScalarWhereWithAggregatesInput[]
    NOT?: CandidateScalarWhereWithAggregatesInput | CandidateScalarWhereWithAggregatesInput[]
    id?: StringWithAggregatesFilter<"Candidate"> | string
    name?: StringWithAggregatesFilter<"Candidate"> | string
    party?: StringWithAggregatesFilter<"Candidate"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Candidate"> | Date | string
  }

  export type ElectionCreateInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultCreateNestedManyWithoutElectionInput
    transmissions?: TransmissionReportCreateNestedManyWithoutElectionInput
    candidates?: CandidateCreateNestedManyWithoutElectionsInput
  }

  export type ElectionUncheckedCreateInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultUncheckedCreateNestedManyWithoutElectionInput
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutElectionInput
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionsInput
  }

  export type ElectionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUpdateManyWithoutElectionNestedInput
    transmissions?: TransmissionReportUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUpdateManyWithoutElectionsNestedInput
  }

  export type ElectionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUncheckedUpdateManyWithoutElectionNestedInput
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUncheckedUpdateManyWithoutElectionsNestedInput
  }

  export type ElectionCreateManyInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
  }

  export type ElectionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type ElectionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }

  export type VotingMachineCreateInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    table: VotingTableCreateNestedOneWithoutMachineInput
    votingResults?: VotingResultCreateNestedManyWithoutVotingMachineInput
    transmissions?: TransmissionReportCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineUncheckedCreateInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    tableId: string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutVotingMachineInput
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    table?: VotingTableUpdateOneRequiredWithoutMachineNestedInput
    votingResults?: VotingResultUpdateManyWithoutVotingMachineNestedInput
    transmissions?: TransmissionReportUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingMachineUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: StringFieldUpdateOperationsInput | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutVotingMachineNestedInput
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingMachineCreateManyInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    tableId: string
  }

  export type VotingMachineUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingMachineUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingTableCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    machine?: VotingMachineCreateNestedOneWithoutTableInput
    votingCenter: VotingCenterCreateNestedOneWithoutVotingTablesInput
  }

  export type VotingTableUncheckedCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenterId: string
    machine?: VotingMachineUncheckedCreateNestedOneWithoutTableInput
  }

  export type VotingTableUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    machine?: VotingMachineUpdateOneWithoutTableNestedInput
    votingCenter?: VotingCenterUpdateOneRequiredWithoutVotingTablesNestedInput
  }

  export type VotingTableUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenterId?: StringFieldUpdateOperationsInput | string
    machine?: VotingMachineUncheckedUpdateOneWithoutTableNestedInput
  }

  export type VotingTableCreateManyInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenterId: string
  }

  export type VotingTableUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingTableUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenterId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingCenterCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingTables?: VotingTableCreateNestedManyWithoutVotingCenterInput
    municipality: VotingMunicipalityCreateNestedOneWithoutVotingCentersInput
  }

  export type VotingCenterUncheckedCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    municipalityId: string
    votingTables?: VotingTableUncheckedCreateNestedManyWithoutVotingCenterInput
  }

  export type VotingCenterUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingTables?: VotingTableUpdateManyWithoutVotingCenterNestedInput
    municipality?: VotingMunicipalityUpdateOneRequiredWithoutVotingCentersNestedInput
  }

  export type VotingCenterUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    municipalityId?: StringFieldUpdateOperationsInput | string
    votingTables?: VotingTableUncheckedUpdateManyWithoutVotingCenterNestedInput
  }

  export type VotingCenterCreateManyInput = {
    id?: string
    description: string
    createdAt?: Date | string
    municipalityId: string
  }

  export type VotingCenterUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingCenterUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    municipalityId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingMunicipalityCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenters?: VotingCenterCreateNestedManyWithoutMunicipalityInput
    votingState: VotingStateCreateNestedOneWithoutVotingMunicipalitiesInput
  }

  export type VotingMunicipalityUncheckedCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingStateId: string
    votingCenters?: VotingCenterUncheckedCreateNestedManyWithoutMunicipalityInput
  }

  export type VotingMunicipalityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenters?: VotingCenterUpdateManyWithoutMunicipalityNestedInput
    votingState?: VotingStateUpdateOneRequiredWithoutVotingMunicipalitiesNestedInput
  }

  export type VotingMunicipalityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingStateId?: StringFieldUpdateOperationsInput | string
    votingCenters?: VotingCenterUncheckedUpdateManyWithoutMunicipalityNestedInput
  }

  export type VotingMunicipalityCreateManyInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingStateId: string
  }

  export type VotingMunicipalityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingMunicipalityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingStateId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingStateCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingMunicipalities?: VotingMunicipalityCreateNestedManyWithoutVotingStateInput
  }

  export type VotingStateUncheckedCreateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingMunicipalities?: VotingMunicipalityUncheckedCreateNestedManyWithoutVotingStateInput
  }

  export type VotingStateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingMunicipalities?: VotingMunicipalityUpdateManyWithoutVotingStateNestedInput
  }

  export type VotingStateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingMunicipalities?: VotingMunicipalityUncheckedUpdateManyWithoutVotingStateNestedInput
  }

  export type VotingStateCreateManyInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingStateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingStateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingResultCreateInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidate?: CandidateCreateNestedOneWithoutVotingResultsInput
    votingMachine: VotingMachineCreateNestedOneWithoutVotingResultsInput
    election: ElectionCreateNestedOneWithoutResultsInput
  }

  export type VotingResultUncheckedCreateInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    machineId: string
    electionId: string
  }

  export type VotingResultUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidate?: CandidateUpdateOneWithoutVotingResultsNestedInput
    votingMachine?: VotingMachineUpdateOneRequiredWithoutVotingResultsNestedInput
    election?: ElectionUpdateOneRequiredWithoutResultsNestedInput
  }

  export type VotingResultUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultCreateManyInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    machineId: string
    electionId: string
  }

  export type VotingResultUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
  }

  export type VotingResultUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type TransmissionReportCreateInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    votingMachine: VotingMachineCreateNestedOneWithoutTransmissionsInput
    election: ElectionCreateNestedOneWithoutTransmissionsInput
    candidateVotes?: CandidateVoteCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportUncheckedCreateInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    machineId: string
    electionId: string
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    votingMachine?: VotingMachineUpdateOneRequiredWithoutTransmissionsNestedInput
    election?: ElectionUpdateOneRequiredWithoutTransmissionsNestedInput
    candidateVotes?: CandidateVoteUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportCreateManyInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    machineId: string
    electionId: string
  }

  export type TransmissionReportUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
  }

  export type TransmissionReportUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateVoteCreateInput = {
    id?: string
    votes: number
    transmission: TransmissionReportCreateNestedOneWithoutCandidateVotesInput
    candidate: CandidateCreateNestedOneWithoutCandidateVotesInput
  }

  export type CandidateVoteUncheckedCreateInput = {
    id?: string
    votes: number
    transmissionId: string
    candidateId: string
  }

  export type CandidateVoteUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmission?: TransmissionReportUpdateOneRequiredWithoutCandidateVotesNestedInput
    candidate?: CandidateUpdateOneRequiredWithoutCandidateVotesNestedInput
  }

  export type CandidateVoteUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmissionId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateVoteCreateManyInput = {
    id?: string
    votes: number
    transmissionId: string
    candidateId: string
  }

  export type CandidateVoteUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
  }

  export type CandidateVoteUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmissionId?: StringFieldUpdateOperationsInput | string
    candidateId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateCreateInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultCreateNestedManyWithoutCandidateInput
    candidateVotes?: CandidateVoteCreateNestedManyWithoutCandidateInput
    elections?: ElectionCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateUncheckedCreateInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutCandidateInput
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutCandidateInput
    elections?: ElectionUncheckedCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUpdateManyWithoutCandidateNestedInput
    candidateVotes?: CandidateVoteUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUpdateManyWithoutCandidatesNestedInput
  }

  export type CandidateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutCandidateNestedInput
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUncheckedUpdateManyWithoutCandidatesNestedInput
  }

  export type CandidateCreateManyInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
  }

  export type CandidateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type VotingResultListRelationFilter = {
    every?: VotingResultWhereInput
    some?: VotingResultWhereInput
    none?: VotingResultWhereInput
  }

  export type TransmissionReportListRelationFilter = {
    every?: TransmissionReportWhereInput
    some?: TransmissionReportWhereInput
    none?: TransmissionReportWhereInput
  }

  export type CandidateListRelationFilter = {
    every?: CandidateWhereInput
    some?: CandidateWhereInput
    none?: CandidateWhereInput
  }

  export type VotingResultOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransmissionReportOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CandidateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type ElectionCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    date?: SortOrder
    isActive?: SortOrder
  }

  export type ElectionMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    date?: SortOrder
    isActive?: SortOrder
  }

  export type ElectionMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    date?: SortOrder
    isActive?: SortOrder
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type VotingTableRelationFilter = {
    is?: VotingTableWhereInput
    isNot?: VotingTableWhereInput
  }

  export type VotingMachineCountOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    createdAt?: SortOrder
    tableId?: SortOrder
  }

  export type VotingMachineMaxOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    createdAt?: SortOrder
    tableId?: SortOrder
  }

  export type VotingMachineMinOrderByAggregateInput = {
    id?: SortOrder
    fingerprint?: SortOrder
    createdAt?: SortOrder
    tableId?: SortOrder
  }

  export type VotingMachineNullableRelationFilter = {
    is?: VotingMachineWhereInput | null
    isNot?: VotingMachineWhereInput | null
  }

  export type VotingCenterRelationFilter = {
    is?: VotingCenterWhereInput
    isNot?: VotingCenterWhereInput
  }

  export type VotingTableCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingCenterId?: SortOrder
  }

  export type VotingTableMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingCenterId?: SortOrder
  }

  export type VotingTableMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingCenterId?: SortOrder
  }

  export type VotingTableListRelationFilter = {
    every?: VotingTableWhereInput
    some?: VotingTableWhereInput
    none?: VotingTableWhereInput
  }

  export type VotingMunicipalityRelationFilter = {
    is?: VotingMunicipalityWhereInput
    isNot?: VotingMunicipalityWhereInput
  }

  export type VotingTableOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VotingCenterCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    municipalityId?: SortOrder
  }

  export type VotingCenterMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    municipalityId?: SortOrder
  }

  export type VotingCenterMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    municipalityId?: SortOrder
  }

  export type VotingCenterListRelationFilter = {
    every?: VotingCenterWhereInput
    some?: VotingCenterWhereInput
    none?: VotingCenterWhereInput
  }

  export type VotingStateRelationFilter = {
    is?: VotingStateWhereInput
    isNot?: VotingStateWhereInput
  }

  export type VotingCenterOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VotingMunicipalityCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingStateId?: SortOrder
  }

  export type VotingMunicipalityMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingStateId?: SortOrder
  }

  export type VotingMunicipalityMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
    votingStateId?: SortOrder
  }

  export type VotingMunicipalityListRelationFilter = {
    every?: VotingMunicipalityWhereInput
    some?: VotingMunicipalityWhereInput
    none?: VotingMunicipalityWhereInput
  }

  export type VotingMunicipalityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type VotingStateCountOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type VotingStateMaxOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type VotingStateMinOrderByAggregateInput = {
    id?: SortOrder
    description?: SortOrder
    createdAt?: SortOrder
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type CandidateNullableRelationFilter = {
    is?: CandidateWhereInput | null
    isNot?: CandidateWhereInput | null
  }

  export type VotingMachineRelationFilter = {
    is?: VotingMachineWhereInput
    isNot?: VotingMachineWhereInput
  }

  export type ElectionRelationFilter = {
    is?: ElectionWhereInput
    isNot?: ElectionWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type VotingResultCountOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    totalVotes?: SortOrder
    candidateId?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type VotingResultAvgOrderByAggregateInput = {
    totalVotes?: SortOrder
  }

  export type VotingResultMaxOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    totalVotes?: SortOrder
    candidateId?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type VotingResultMinOrderByAggregateInput = {
    id?: SortOrder
    timestamp?: SortOrder
    totalVotes?: SortOrder
    candidateId?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type VotingResultSumOrderByAggregateInput = {
    totalVotes?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type CandidateVoteListRelationFilter = {
    every?: CandidateVoteWhereInput
    some?: CandidateVoteWhereInput
    none?: CandidateVoteWhereInput
  }

  export type CandidateVoteOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TransmissionReportMachineIdElectionIdCompoundUniqueInput = {
    machineId: string
    electionId: string
  }

  export type TransmissionReportCountOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
    hashSignature?: SortOrder
    status?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type TransmissionReportAvgOrderByAggregateInput = {
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
  }

  export type TransmissionReportMaxOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
    hashSignature?: SortOrder
    status?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type TransmissionReportMinOrderByAggregateInput = {
    id?: SortOrder
    createdAt?: SortOrder
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
    hashSignature?: SortOrder
    status?: SortOrder
    machineId?: SortOrder
    electionId?: SortOrder
  }

  export type TransmissionReportSumOrderByAggregateInput = {
    totalVoters?: SortOrder
    blankVotes?: SortOrder
    nullVotes?: SortOrder
  }

  export type TransmissionReportRelationFilter = {
    is?: TransmissionReportWhereInput
    isNot?: TransmissionReportWhereInput
  }

  export type CandidateRelationFilter = {
    is?: CandidateWhereInput
    isNot?: CandidateWhereInput
  }

  export type CandidateVoteCountOrderByAggregateInput = {
    id?: SortOrder
    votes?: SortOrder
    transmissionId?: SortOrder
    candidateId?: SortOrder
  }

  export type CandidateVoteAvgOrderByAggregateInput = {
    votes?: SortOrder
  }

  export type CandidateVoteMaxOrderByAggregateInput = {
    id?: SortOrder
    votes?: SortOrder
    transmissionId?: SortOrder
    candidateId?: SortOrder
  }

  export type CandidateVoteMinOrderByAggregateInput = {
    id?: SortOrder
    votes?: SortOrder
    transmissionId?: SortOrder
    candidateId?: SortOrder
  }

  export type CandidateVoteSumOrderByAggregateInput = {
    votes?: SortOrder
  }

  export type ElectionListRelationFilter = {
    every?: ElectionWhereInput
    some?: ElectionWhereInput
    none?: ElectionWhereInput
  }

  export type ElectionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CandidateCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    party?: SortOrder
    createdAt?: SortOrder
  }

  export type CandidateMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    party?: SortOrder
    createdAt?: SortOrder
  }

  export type CandidateMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    party?: SortOrder
    createdAt?: SortOrder
  }

  export type VotingResultCreateNestedManyWithoutElectionInput = {
    create?: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput> | VotingResultCreateWithoutElectionInput[] | VotingResultUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutElectionInput | VotingResultCreateOrConnectWithoutElectionInput[]
    createMany?: VotingResultCreateManyElectionInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type TransmissionReportCreateNestedManyWithoutElectionInput = {
    create?: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput> | TransmissionReportCreateWithoutElectionInput[] | TransmissionReportUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutElectionInput | TransmissionReportCreateOrConnectWithoutElectionInput[]
    createMany?: TransmissionReportCreateManyElectionInputEnvelope
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
  }

  export type CandidateCreateNestedManyWithoutElectionsInput = {
    create?: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput> | CandidateCreateWithoutElectionsInput[] | CandidateUncheckedCreateWithoutElectionsInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionsInput | CandidateCreateOrConnectWithoutElectionsInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
  }

  export type VotingResultUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput> | VotingResultCreateWithoutElectionInput[] | VotingResultUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutElectionInput | VotingResultCreateOrConnectWithoutElectionInput[]
    createMany?: VotingResultCreateManyElectionInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type TransmissionReportUncheckedCreateNestedManyWithoutElectionInput = {
    create?: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput> | TransmissionReportCreateWithoutElectionInput[] | TransmissionReportUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutElectionInput | TransmissionReportCreateOrConnectWithoutElectionInput[]
    createMany?: TransmissionReportCreateManyElectionInputEnvelope
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
  }

  export type CandidateUncheckedCreateNestedManyWithoutElectionsInput = {
    create?: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput> | CandidateCreateWithoutElectionsInput[] | CandidateUncheckedCreateWithoutElectionsInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionsInput | CandidateCreateOrConnectWithoutElectionsInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type VotingResultUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput> | VotingResultCreateWithoutElectionInput[] | VotingResultUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutElectionInput | VotingResultCreateOrConnectWithoutElectionInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutElectionInput | VotingResultUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VotingResultCreateManyElectionInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutElectionInput | VotingResultUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutElectionInput | VotingResultUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type TransmissionReportUpdateManyWithoutElectionNestedInput = {
    create?: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput> | TransmissionReportCreateWithoutElectionInput[] | TransmissionReportUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutElectionInput | TransmissionReportCreateOrConnectWithoutElectionInput[]
    upsert?: TransmissionReportUpsertWithWhereUniqueWithoutElectionInput | TransmissionReportUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: TransmissionReportCreateManyElectionInputEnvelope
    set?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    disconnect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    delete?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    update?: TransmissionReportUpdateWithWhereUniqueWithoutElectionInput | TransmissionReportUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: TransmissionReportUpdateManyWithWhereWithoutElectionInput | TransmissionReportUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
  }

  export type CandidateUpdateManyWithoutElectionsNestedInput = {
    create?: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput> | CandidateCreateWithoutElectionsInput[] | CandidateUncheckedCreateWithoutElectionsInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionsInput | CandidateCreateOrConnectWithoutElectionsInput[]
    upsert?: CandidateUpsertWithWhereUniqueWithoutElectionsInput | CandidateUpsertWithWhereUniqueWithoutElectionsInput[]
    set?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    disconnect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    delete?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    update?: CandidateUpdateWithWhereUniqueWithoutElectionsInput | CandidateUpdateWithWhereUniqueWithoutElectionsInput[]
    updateMany?: CandidateUpdateManyWithWhereWithoutElectionsInput | CandidateUpdateManyWithWhereWithoutElectionsInput[]
    deleteMany?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
  }

  export type VotingResultUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput> | VotingResultCreateWithoutElectionInput[] | VotingResultUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutElectionInput | VotingResultCreateOrConnectWithoutElectionInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutElectionInput | VotingResultUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: VotingResultCreateManyElectionInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutElectionInput | VotingResultUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutElectionInput | VotingResultUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type TransmissionReportUncheckedUpdateManyWithoutElectionNestedInput = {
    create?: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput> | TransmissionReportCreateWithoutElectionInput[] | TransmissionReportUncheckedCreateWithoutElectionInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutElectionInput | TransmissionReportCreateOrConnectWithoutElectionInput[]
    upsert?: TransmissionReportUpsertWithWhereUniqueWithoutElectionInput | TransmissionReportUpsertWithWhereUniqueWithoutElectionInput[]
    createMany?: TransmissionReportCreateManyElectionInputEnvelope
    set?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    disconnect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    delete?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    update?: TransmissionReportUpdateWithWhereUniqueWithoutElectionInput | TransmissionReportUpdateWithWhereUniqueWithoutElectionInput[]
    updateMany?: TransmissionReportUpdateManyWithWhereWithoutElectionInput | TransmissionReportUpdateManyWithWhereWithoutElectionInput[]
    deleteMany?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
  }

  export type CandidateUncheckedUpdateManyWithoutElectionsNestedInput = {
    create?: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput> | CandidateCreateWithoutElectionsInput[] | CandidateUncheckedCreateWithoutElectionsInput[]
    connectOrCreate?: CandidateCreateOrConnectWithoutElectionsInput | CandidateCreateOrConnectWithoutElectionsInput[]
    upsert?: CandidateUpsertWithWhereUniqueWithoutElectionsInput | CandidateUpsertWithWhereUniqueWithoutElectionsInput[]
    set?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    disconnect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    delete?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    connect?: CandidateWhereUniqueInput | CandidateWhereUniqueInput[]
    update?: CandidateUpdateWithWhereUniqueWithoutElectionsInput | CandidateUpdateWithWhereUniqueWithoutElectionsInput[]
    updateMany?: CandidateUpdateManyWithWhereWithoutElectionsInput | CandidateUpdateManyWithWhereWithoutElectionsInput[]
    deleteMany?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
  }

  export type VotingTableCreateNestedOneWithoutMachineInput = {
    create?: XOR<VotingTableCreateWithoutMachineInput, VotingTableUncheckedCreateWithoutMachineInput>
    connectOrCreate?: VotingTableCreateOrConnectWithoutMachineInput
    connect?: VotingTableWhereUniqueInput
  }

  export type VotingResultCreateNestedManyWithoutVotingMachineInput = {
    create?: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput> | VotingResultCreateWithoutVotingMachineInput[] | VotingResultUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutVotingMachineInput | VotingResultCreateOrConnectWithoutVotingMachineInput[]
    createMany?: VotingResultCreateManyVotingMachineInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type TransmissionReportCreateNestedManyWithoutVotingMachineInput = {
    create?: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput> | TransmissionReportCreateWithoutVotingMachineInput[] | TransmissionReportUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutVotingMachineInput | TransmissionReportCreateOrConnectWithoutVotingMachineInput[]
    createMany?: TransmissionReportCreateManyVotingMachineInputEnvelope
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
  }

  export type VotingResultUncheckedCreateNestedManyWithoutVotingMachineInput = {
    create?: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput> | VotingResultCreateWithoutVotingMachineInput[] | VotingResultUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutVotingMachineInput | VotingResultCreateOrConnectWithoutVotingMachineInput[]
    createMany?: VotingResultCreateManyVotingMachineInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type TransmissionReportUncheckedCreateNestedManyWithoutVotingMachineInput = {
    create?: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput> | TransmissionReportCreateWithoutVotingMachineInput[] | TransmissionReportUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutVotingMachineInput | TransmissionReportCreateOrConnectWithoutVotingMachineInput[]
    createMany?: TransmissionReportCreateManyVotingMachineInputEnvelope
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
  }

  export type VotingTableUpdateOneRequiredWithoutMachineNestedInput = {
    create?: XOR<VotingTableCreateWithoutMachineInput, VotingTableUncheckedCreateWithoutMachineInput>
    connectOrCreate?: VotingTableCreateOrConnectWithoutMachineInput
    upsert?: VotingTableUpsertWithoutMachineInput
    connect?: VotingTableWhereUniqueInput
    update?: XOR<XOR<VotingTableUpdateToOneWithWhereWithoutMachineInput, VotingTableUpdateWithoutMachineInput>, VotingTableUncheckedUpdateWithoutMachineInput>
  }

  export type VotingResultUpdateManyWithoutVotingMachineNestedInput = {
    create?: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput> | VotingResultCreateWithoutVotingMachineInput[] | VotingResultUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutVotingMachineInput | VotingResultCreateOrConnectWithoutVotingMachineInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutVotingMachineInput | VotingResultUpsertWithWhereUniqueWithoutVotingMachineInput[]
    createMany?: VotingResultCreateManyVotingMachineInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutVotingMachineInput | VotingResultUpdateWithWhereUniqueWithoutVotingMachineInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutVotingMachineInput | VotingResultUpdateManyWithWhereWithoutVotingMachineInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type TransmissionReportUpdateManyWithoutVotingMachineNestedInput = {
    create?: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput> | TransmissionReportCreateWithoutVotingMachineInput[] | TransmissionReportUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutVotingMachineInput | TransmissionReportCreateOrConnectWithoutVotingMachineInput[]
    upsert?: TransmissionReportUpsertWithWhereUniqueWithoutVotingMachineInput | TransmissionReportUpsertWithWhereUniqueWithoutVotingMachineInput[]
    createMany?: TransmissionReportCreateManyVotingMachineInputEnvelope
    set?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    disconnect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    delete?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    update?: TransmissionReportUpdateWithWhereUniqueWithoutVotingMachineInput | TransmissionReportUpdateWithWhereUniqueWithoutVotingMachineInput[]
    updateMany?: TransmissionReportUpdateManyWithWhereWithoutVotingMachineInput | TransmissionReportUpdateManyWithWhereWithoutVotingMachineInput[]
    deleteMany?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
  }

  export type VotingResultUncheckedUpdateManyWithoutVotingMachineNestedInput = {
    create?: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput> | VotingResultCreateWithoutVotingMachineInput[] | VotingResultUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutVotingMachineInput | VotingResultCreateOrConnectWithoutVotingMachineInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutVotingMachineInput | VotingResultUpsertWithWhereUniqueWithoutVotingMachineInput[]
    createMany?: VotingResultCreateManyVotingMachineInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutVotingMachineInput | VotingResultUpdateWithWhereUniqueWithoutVotingMachineInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutVotingMachineInput | VotingResultUpdateManyWithWhereWithoutVotingMachineInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type TransmissionReportUncheckedUpdateManyWithoutVotingMachineNestedInput = {
    create?: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput> | TransmissionReportCreateWithoutVotingMachineInput[] | TransmissionReportUncheckedCreateWithoutVotingMachineInput[]
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutVotingMachineInput | TransmissionReportCreateOrConnectWithoutVotingMachineInput[]
    upsert?: TransmissionReportUpsertWithWhereUniqueWithoutVotingMachineInput | TransmissionReportUpsertWithWhereUniqueWithoutVotingMachineInput[]
    createMany?: TransmissionReportCreateManyVotingMachineInputEnvelope
    set?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    disconnect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    delete?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    connect?: TransmissionReportWhereUniqueInput | TransmissionReportWhereUniqueInput[]
    update?: TransmissionReportUpdateWithWhereUniqueWithoutVotingMachineInput | TransmissionReportUpdateWithWhereUniqueWithoutVotingMachineInput[]
    updateMany?: TransmissionReportUpdateManyWithWhereWithoutVotingMachineInput | TransmissionReportUpdateManyWithWhereWithoutVotingMachineInput[]
    deleteMany?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
  }

  export type VotingMachineCreateNestedOneWithoutTableInput = {
    create?: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTableInput
    connect?: VotingMachineWhereUniqueInput
  }

  export type VotingCenterCreateNestedOneWithoutVotingTablesInput = {
    create?: XOR<VotingCenterCreateWithoutVotingTablesInput, VotingCenterUncheckedCreateWithoutVotingTablesInput>
    connectOrCreate?: VotingCenterCreateOrConnectWithoutVotingTablesInput
    connect?: VotingCenterWhereUniqueInput
  }

  export type VotingMachineUncheckedCreateNestedOneWithoutTableInput = {
    create?: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTableInput
    connect?: VotingMachineWhereUniqueInput
  }

  export type VotingMachineUpdateOneWithoutTableNestedInput = {
    create?: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTableInput
    upsert?: VotingMachineUpsertWithoutTableInput
    disconnect?: VotingMachineWhereInput | boolean
    delete?: VotingMachineWhereInput | boolean
    connect?: VotingMachineWhereUniqueInput
    update?: XOR<XOR<VotingMachineUpdateToOneWithWhereWithoutTableInput, VotingMachineUpdateWithoutTableInput>, VotingMachineUncheckedUpdateWithoutTableInput>
  }

  export type VotingCenterUpdateOneRequiredWithoutVotingTablesNestedInput = {
    create?: XOR<VotingCenterCreateWithoutVotingTablesInput, VotingCenterUncheckedCreateWithoutVotingTablesInput>
    connectOrCreate?: VotingCenterCreateOrConnectWithoutVotingTablesInput
    upsert?: VotingCenterUpsertWithoutVotingTablesInput
    connect?: VotingCenterWhereUniqueInput
    update?: XOR<XOR<VotingCenterUpdateToOneWithWhereWithoutVotingTablesInput, VotingCenterUpdateWithoutVotingTablesInput>, VotingCenterUncheckedUpdateWithoutVotingTablesInput>
  }

  export type VotingMachineUncheckedUpdateOneWithoutTableNestedInput = {
    create?: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTableInput
    upsert?: VotingMachineUpsertWithoutTableInput
    disconnect?: VotingMachineWhereInput | boolean
    delete?: VotingMachineWhereInput | boolean
    connect?: VotingMachineWhereUniqueInput
    update?: XOR<XOR<VotingMachineUpdateToOneWithWhereWithoutTableInput, VotingMachineUpdateWithoutTableInput>, VotingMachineUncheckedUpdateWithoutTableInput>
  }

  export type VotingTableCreateNestedManyWithoutVotingCenterInput = {
    create?: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput> | VotingTableCreateWithoutVotingCenterInput[] | VotingTableUncheckedCreateWithoutVotingCenterInput[]
    connectOrCreate?: VotingTableCreateOrConnectWithoutVotingCenterInput | VotingTableCreateOrConnectWithoutVotingCenterInput[]
    createMany?: VotingTableCreateManyVotingCenterInputEnvelope
    connect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
  }

  export type VotingMunicipalityCreateNestedOneWithoutVotingCentersInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingCentersInput, VotingMunicipalityUncheckedCreateWithoutVotingCentersInput>
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingCentersInput
    connect?: VotingMunicipalityWhereUniqueInput
  }

  export type VotingTableUncheckedCreateNestedManyWithoutVotingCenterInput = {
    create?: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput> | VotingTableCreateWithoutVotingCenterInput[] | VotingTableUncheckedCreateWithoutVotingCenterInput[]
    connectOrCreate?: VotingTableCreateOrConnectWithoutVotingCenterInput | VotingTableCreateOrConnectWithoutVotingCenterInput[]
    createMany?: VotingTableCreateManyVotingCenterInputEnvelope
    connect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
  }

  export type VotingTableUpdateManyWithoutVotingCenterNestedInput = {
    create?: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput> | VotingTableCreateWithoutVotingCenterInput[] | VotingTableUncheckedCreateWithoutVotingCenterInput[]
    connectOrCreate?: VotingTableCreateOrConnectWithoutVotingCenterInput | VotingTableCreateOrConnectWithoutVotingCenterInput[]
    upsert?: VotingTableUpsertWithWhereUniqueWithoutVotingCenterInput | VotingTableUpsertWithWhereUniqueWithoutVotingCenterInput[]
    createMany?: VotingTableCreateManyVotingCenterInputEnvelope
    set?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    disconnect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    delete?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    connect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    update?: VotingTableUpdateWithWhereUniqueWithoutVotingCenterInput | VotingTableUpdateWithWhereUniqueWithoutVotingCenterInput[]
    updateMany?: VotingTableUpdateManyWithWhereWithoutVotingCenterInput | VotingTableUpdateManyWithWhereWithoutVotingCenterInput[]
    deleteMany?: VotingTableScalarWhereInput | VotingTableScalarWhereInput[]
  }

  export type VotingMunicipalityUpdateOneRequiredWithoutVotingCentersNestedInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingCentersInput, VotingMunicipalityUncheckedCreateWithoutVotingCentersInput>
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingCentersInput
    upsert?: VotingMunicipalityUpsertWithoutVotingCentersInput
    connect?: VotingMunicipalityWhereUniqueInput
    update?: XOR<XOR<VotingMunicipalityUpdateToOneWithWhereWithoutVotingCentersInput, VotingMunicipalityUpdateWithoutVotingCentersInput>, VotingMunicipalityUncheckedUpdateWithoutVotingCentersInput>
  }

  export type VotingTableUncheckedUpdateManyWithoutVotingCenterNestedInput = {
    create?: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput> | VotingTableCreateWithoutVotingCenterInput[] | VotingTableUncheckedCreateWithoutVotingCenterInput[]
    connectOrCreate?: VotingTableCreateOrConnectWithoutVotingCenterInput | VotingTableCreateOrConnectWithoutVotingCenterInput[]
    upsert?: VotingTableUpsertWithWhereUniqueWithoutVotingCenterInput | VotingTableUpsertWithWhereUniqueWithoutVotingCenterInput[]
    createMany?: VotingTableCreateManyVotingCenterInputEnvelope
    set?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    disconnect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    delete?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    connect?: VotingTableWhereUniqueInput | VotingTableWhereUniqueInput[]
    update?: VotingTableUpdateWithWhereUniqueWithoutVotingCenterInput | VotingTableUpdateWithWhereUniqueWithoutVotingCenterInput[]
    updateMany?: VotingTableUpdateManyWithWhereWithoutVotingCenterInput | VotingTableUpdateManyWithWhereWithoutVotingCenterInput[]
    deleteMany?: VotingTableScalarWhereInput | VotingTableScalarWhereInput[]
  }

  export type VotingCenterCreateNestedManyWithoutMunicipalityInput = {
    create?: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput> | VotingCenterCreateWithoutMunicipalityInput[] | VotingCenterUncheckedCreateWithoutMunicipalityInput[]
    connectOrCreate?: VotingCenterCreateOrConnectWithoutMunicipalityInput | VotingCenterCreateOrConnectWithoutMunicipalityInput[]
    createMany?: VotingCenterCreateManyMunicipalityInputEnvelope
    connect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
  }

  export type VotingStateCreateNestedOneWithoutVotingMunicipalitiesInput = {
    create?: XOR<VotingStateCreateWithoutVotingMunicipalitiesInput, VotingStateUncheckedCreateWithoutVotingMunicipalitiesInput>
    connectOrCreate?: VotingStateCreateOrConnectWithoutVotingMunicipalitiesInput
    connect?: VotingStateWhereUniqueInput
  }

  export type VotingCenterUncheckedCreateNestedManyWithoutMunicipalityInput = {
    create?: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput> | VotingCenterCreateWithoutMunicipalityInput[] | VotingCenterUncheckedCreateWithoutMunicipalityInput[]
    connectOrCreate?: VotingCenterCreateOrConnectWithoutMunicipalityInput | VotingCenterCreateOrConnectWithoutMunicipalityInput[]
    createMany?: VotingCenterCreateManyMunicipalityInputEnvelope
    connect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
  }

  export type VotingCenterUpdateManyWithoutMunicipalityNestedInput = {
    create?: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput> | VotingCenterCreateWithoutMunicipalityInput[] | VotingCenterUncheckedCreateWithoutMunicipalityInput[]
    connectOrCreate?: VotingCenterCreateOrConnectWithoutMunicipalityInput | VotingCenterCreateOrConnectWithoutMunicipalityInput[]
    upsert?: VotingCenterUpsertWithWhereUniqueWithoutMunicipalityInput | VotingCenterUpsertWithWhereUniqueWithoutMunicipalityInput[]
    createMany?: VotingCenterCreateManyMunicipalityInputEnvelope
    set?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    disconnect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    delete?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    connect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    update?: VotingCenterUpdateWithWhereUniqueWithoutMunicipalityInput | VotingCenterUpdateWithWhereUniqueWithoutMunicipalityInput[]
    updateMany?: VotingCenterUpdateManyWithWhereWithoutMunicipalityInput | VotingCenterUpdateManyWithWhereWithoutMunicipalityInput[]
    deleteMany?: VotingCenterScalarWhereInput | VotingCenterScalarWhereInput[]
  }

  export type VotingStateUpdateOneRequiredWithoutVotingMunicipalitiesNestedInput = {
    create?: XOR<VotingStateCreateWithoutVotingMunicipalitiesInput, VotingStateUncheckedCreateWithoutVotingMunicipalitiesInput>
    connectOrCreate?: VotingStateCreateOrConnectWithoutVotingMunicipalitiesInput
    upsert?: VotingStateUpsertWithoutVotingMunicipalitiesInput
    connect?: VotingStateWhereUniqueInput
    update?: XOR<XOR<VotingStateUpdateToOneWithWhereWithoutVotingMunicipalitiesInput, VotingStateUpdateWithoutVotingMunicipalitiesInput>, VotingStateUncheckedUpdateWithoutVotingMunicipalitiesInput>
  }

  export type VotingCenterUncheckedUpdateManyWithoutMunicipalityNestedInput = {
    create?: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput> | VotingCenterCreateWithoutMunicipalityInput[] | VotingCenterUncheckedCreateWithoutMunicipalityInput[]
    connectOrCreate?: VotingCenterCreateOrConnectWithoutMunicipalityInput | VotingCenterCreateOrConnectWithoutMunicipalityInput[]
    upsert?: VotingCenterUpsertWithWhereUniqueWithoutMunicipalityInput | VotingCenterUpsertWithWhereUniqueWithoutMunicipalityInput[]
    createMany?: VotingCenterCreateManyMunicipalityInputEnvelope
    set?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    disconnect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    delete?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    connect?: VotingCenterWhereUniqueInput | VotingCenterWhereUniqueInput[]
    update?: VotingCenterUpdateWithWhereUniqueWithoutMunicipalityInput | VotingCenterUpdateWithWhereUniqueWithoutMunicipalityInput[]
    updateMany?: VotingCenterUpdateManyWithWhereWithoutMunicipalityInput | VotingCenterUpdateManyWithWhereWithoutMunicipalityInput[]
    deleteMany?: VotingCenterScalarWhereInput | VotingCenterScalarWhereInput[]
  }

  export type VotingMunicipalityCreateNestedManyWithoutVotingStateInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput> | VotingMunicipalityCreateWithoutVotingStateInput[] | VotingMunicipalityUncheckedCreateWithoutVotingStateInput[]
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingStateInput | VotingMunicipalityCreateOrConnectWithoutVotingStateInput[]
    createMany?: VotingMunicipalityCreateManyVotingStateInputEnvelope
    connect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
  }

  export type VotingMunicipalityUncheckedCreateNestedManyWithoutVotingStateInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput> | VotingMunicipalityCreateWithoutVotingStateInput[] | VotingMunicipalityUncheckedCreateWithoutVotingStateInput[]
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingStateInput | VotingMunicipalityCreateOrConnectWithoutVotingStateInput[]
    createMany?: VotingMunicipalityCreateManyVotingStateInputEnvelope
    connect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
  }

  export type VotingMunicipalityUpdateManyWithoutVotingStateNestedInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput> | VotingMunicipalityCreateWithoutVotingStateInput[] | VotingMunicipalityUncheckedCreateWithoutVotingStateInput[]
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingStateInput | VotingMunicipalityCreateOrConnectWithoutVotingStateInput[]
    upsert?: VotingMunicipalityUpsertWithWhereUniqueWithoutVotingStateInput | VotingMunicipalityUpsertWithWhereUniqueWithoutVotingStateInput[]
    createMany?: VotingMunicipalityCreateManyVotingStateInputEnvelope
    set?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    disconnect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    delete?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    connect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    update?: VotingMunicipalityUpdateWithWhereUniqueWithoutVotingStateInput | VotingMunicipalityUpdateWithWhereUniqueWithoutVotingStateInput[]
    updateMany?: VotingMunicipalityUpdateManyWithWhereWithoutVotingStateInput | VotingMunicipalityUpdateManyWithWhereWithoutVotingStateInput[]
    deleteMany?: VotingMunicipalityScalarWhereInput | VotingMunicipalityScalarWhereInput[]
  }

  export type VotingMunicipalityUncheckedUpdateManyWithoutVotingStateNestedInput = {
    create?: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput> | VotingMunicipalityCreateWithoutVotingStateInput[] | VotingMunicipalityUncheckedCreateWithoutVotingStateInput[]
    connectOrCreate?: VotingMunicipalityCreateOrConnectWithoutVotingStateInput | VotingMunicipalityCreateOrConnectWithoutVotingStateInput[]
    upsert?: VotingMunicipalityUpsertWithWhereUniqueWithoutVotingStateInput | VotingMunicipalityUpsertWithWhereUniqueWithoutVotingStateInput[]
    createMany?: VotingMunicipalityCreateManyVotingStateInputEnvelope
    set?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    disconnect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    delete?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    connect?: VotingMunicipalityWhereUniqueInput | VotingMunicipalityWhereUniqueInput[]
    update?: VotingMunicipalityUpdateWithWhereUniqueWithoutVotingStateInput | VotingMunicipalityUpdateWithWhereUniqueWithoutVotingStateInput[]
    updateMany?: VotingMunicipalityUpdateManyWithWhereWithoutVotingStateInput | VotingMunicipalityUpdateManyWithWhereWithoutVotingStateInput[]
    deleteMany?: VotingMunicipalityScalarWhereInput | VotingMunicipalityScalarWhereInput[]
  }

  export type CandidateCreateNestedOneWithoutVotingResultsInput = {
    create?: XOR<CandidateCreateWithoutVotingResultsInput, CandidateUncheckedCreateWithoutVotingResultsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutVotingResultsInput
    connect?: CandidateWhereUniqueInput
  }

  export type VotingMachineCreateNestedOneWithoutVotingResultsInput = {
    create?: XOR<VotingMachineCreateWithoutVotingResultsInput, VotingMachineUncheckedCreateWithoutVotingResultsInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutVotingResultsInput
    connect?: VotingMachineWhereUniqueInput
  }

  export type ElectionCreateNestedOneWithoutResultsInput = {
    create?: XOR<ElectionCreateWithoutResultsInput, ElectionUncheckedCreateWithoutResultsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutResultsInput
    connect?: ElectionWhereUniqueInput
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type CandidateUpdateOneWithoutVotingResultsNestedInput = {
    create?: XOR<CandidateCreateWithoutVotingResultsInput, CandidateUncheckedCreateWithoutVotingResultsInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutVotingResultsInput
    upsert?: CandidateUpsertWithoutVotingResultsInput
    disconnect?: CandidateWhereInput | boolean
    delete?: CandidateWhereInput | boolean
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutVotingResultsInput, CandidateUpdateWithoutVotingResultsInput>, CandidateUncheckedUpdateWithoutVotingResultsInput>
  }

  export type VotingMachineUpdateOneRequiredWithoutVotingResultsNestedInput = {
    create?: XOR<VotingMachineCreateWithoutVotingResultsInput, VotingMachineUncheckedCreateWithoutVotingResultsInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutVotingResultsInput
    upsert?: VotingMachineUpsertWithoutVotingResultsInput
    connect?: VotingMachineWhereUniqueInput
    update?: XOR<XOR<VotingMachineUpdateToOneWithWhereWithoutVotingResultsInput, VotingMachineUpdateWithoutVotingResultsInput>, VotingMachineUncheckedUpdateWithoutVotingResultsInput>
  }

  export type ElectionUpdateOneRequiredWithoutResultsNestedInput = {
    create?: XOR<ElectionCreateWithoutResultsInput, ElectionUncheckedCreateWithoutResultsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutResultsInput
    upsert?: ElectionUpsertWithoutResultsInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutResultsInput, ElectionUpdateWithoutResultsInput>, ElectionUncheckedUpdateWithoutResultsInput>
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type VotingMachineCreateNestedOneWithoutTransmissionsInput = {
    create?: XOR<VotingMachineCreateWithoutTransmissionsInput, VotingMachineUncheckedCreateWithoutTransmissionsInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTransmissionsInput
    connect?: VotingMachineWhereUniqueInput
  }

  export type ElectionCreateNestedOneWithoutTransmissionsInput = {
    create?: XOR<ElectionCreateWithoutTransmissionsInput, ElectionUncheckedCreateWithoutTransmissionsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutTransmissionsInput
    connect?: ElectionWhereUniqueInput
  }

  export type CandidateVoteCreateNestedManyWithoutTransmissionInput = {
    create?: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput> | CandidateVoteCreateWithoutTransmissionInput[] | CandidateVoteUncheckedCreateWithoutTransmissionInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutTransmissionInput | CandidateVoteCreateOrConnectWithoutTransmissionInput[]
    createMany?: CandidateVoteCreateManyTransmissionInputEnvelope
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
  }

  export type CandidateVoteUncheckedCreateNestedManyWithoutTransmissionInput = {
    create?: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput> | CandidateVoteCreateWithoutTransmissionInput[] | CandidateVoteUncheckedCreateWithoutTransmissionInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutTransmissionInput | CandidateVoteCreateOrConnectWithoutTransmissionInput[]
    createMany?: CandidateVoteCreateManyTransmissionInputEnvelope
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
  }

  export type VotingMachineUpdateOneRequiredWithoutTransmissionsNestedInput = {
    create?: XOR<VotingMachineCreateWithoutTransmissionsInput, VotingMachineUncheckedCreateWithoutTransmissionsInput>
    connectOrCreate?: VotingMachineCreateOrConnectWithoutTransmissionsInput
    upsert?: VotingMachineUpsertWithoutTransmissionsInput
    connect?: VotingMachineWhereUniqueInput
    update?: XOR<XOR<VotingMachineUpdateToOneWithWhereWithoutTransmissionsInput, VotingMachineUpdateWithoutTransmissionsInput>, VotingMachineUncheckedUpdateWithoutTransmissionsInput>
  }

  export type ElectionUpdateOneRequiredWithoutTransmissionsNestedInput = {
    create?: XOR<ElectionCreateWithoutTransmissionsInput, ElectionUncheckedCreateWithoutTransmissionsInput>
    connectOrCreate?: ElectionCreateOrConnectWithoutTransmissionsInput
    upsert?: ElectionUpsertWithoutTransmissionsInput
    connect?: ElectionWhereUniqueInput
    update?: XOR<XOR<ElectionUpdateToOneWithWhereWithoutTransmissionsInput, ElectionUpdateWithoutTransmissionsInput>, ElectionUncheckedUpdateWithoutTransmissionsInput>
  }

  export type CandidateVoteUpdateManyWithoutTransmissionNestedInput = {
    create?: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput> | CandidateVoteCreateWithoutTransmissionInput[] | CandidateVoteUncheckedCreateWithoutTransmissionInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutTransmissionInput | CandidateVoteCreateOrConnectWithoutTransmissionInput[]
    upsert?: CandidateVoteUpsertWithWhereUniqueWithoutTransmissionInput | CandidateVoteUpsertWithWhereUniqueWithoutTransmissionInput[]
    createMany?: CandidateVoteCreateManyTransmissionInputEnvelope
    set?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    disconnect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    delete?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    update?: CandidateVoteUpdateWithWhereUniqueWithoutTransmissionInput | CandidateVoteUpdateWithWhereUniqueWithoutTransmissionInput[]
    updateMany?: CandidateVoteUpdateManyWithWhereWithoutTransmissionInput | CandidateVoteUpdateManyWithWhereWithoutTransmissionInput[]
    deleteMany?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
  }

  export type CandidateVoteUncheckedUpdateManyWithoutTransmissionNestedInput = {
    create?: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput> | CandidateVoteCreateWithoutTransmissionInput[] | CandidateVoteUncheckedCreateWithoutTransmissionInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutTransmissionInput | CandidateVoteCreateOrConnectWithoutTransmissionInput[]
    upsert?: CandidateVoteUpsertWithWhereUniqueWithoutTransmissionInput | CandidateVoteUpsertWithWhereUniqueWithoutTransmissionInput[]
    createMany?: CandidateVoteCreateManyTransmissionInputEnvelope
    set?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    disconnect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    delete?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    update?: CandidateVoteUpdateWithWhereUniqueWithoutTransmissionInput | CandidateVoteUpdateWithWhereUniqueWithoutTransmissionInput[]
    updateMany?: CandidateVoteUpdateManyWithWhereWithoutTransmissionInput | CandidateVoteUpdateManyWithWhereWithoutTransmissionInput[]
    deleteMany?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
  }

  export type TransmissionReportCreateNestedOneWithoutCandidateVotesInput = {
    create?: XOR<TransmissionReportCreateWithoutCandidateVotesInput, TransmissionReportUncheckedCreateWithoutCandidateVotesInput>
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutCandidateVotesInput
    connect?: TransmissionReportWhereUniqueInput
  }

  export type CandidateCreateNestedOneWithoutCandidateVotesInput = {
    create?: XOR<CandidateCreateWithoutCandidateVotesInput, CandidateUncheckedCreateWithoutCandidateVotesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutCandidateVotesInput
    connect?: CandidateWhereUniqueInput
  }

  export type TransmissionReportUpdateOneRequiredWithoutCandidateVotesNestedInput = {
    create?: XOR<TransmissionReportCreateWithoutCandidateVotesInput, TransmissionReportUncheckedCreateWithoutCandidateVotesInput>
    connectOrCreate?: TransmissionReportCreateOrConnectWithoutCandidateVotesInput
    upsert?: TransmissionReportUpsertWithoutCandidateVotesInput
    connect?: TransmissionReportWhereUniqueInput
    update?: XOR<XOR<TransmissionReportUpdateToOneWithWhereWithoutCandidateVotesInput, TransmissionReportUpdateWithoutCandidateVotesInput>, TransmissionReportUncheckedUpdateWithoutCandidateVotesInput>
  }

  export type CandidateUpdateOneRequiredWithoutCandidateVotesNestedInput = {
    create?: XOR<CandidateCreateWithoutCandidateVotesInput, CandidateUncheckedCreateWithoutCandidateVotesInput>
    connectOrCreate?: CandidateCreateOrConnectWithoutCandidateVotesInput
    upsert?: CandidateUpsertWithoutCandidateVotesInput
    connect?: CandidateWhereUniqueInput
    update?: XOR<XOR<CandidateUpdateToOneWithWhereWithoutCandidateVotesInput, CandidateUpdateWithoutCandidateVotesInput>, CandidateUncheckedUpdateWithoutCandidateVotesInput>
  }

  export type VotingResultCreateNestedManyWithoutCandidateInput = {
    create?: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput> | VotingResultCreateWithoutCandidateInput[] | VotingResultUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutCandidateInput | VotingResultCreateOrConnectWithoutCandidateInput[]
    createMany?: VotingResultCreateManyCandidateInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type CandidateVoteCreateNestedManyWithoutCandidateInput = {
    create?: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput> | CandidateVoteCreateWithoutCandidateInput[] | CandidateVoteUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutCandidateInput | CandidateVoteCreateOrConnectWithoutCandidateInput[]
    createMany?: CandidateVoteCreateManyCandidateInputEnvelope
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
  }

  export type ElectionCreateNestedManyWithoutCandidatesInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput> | ElectionCreateWithoutCandidatesInput[] | ElectionUncheckedCreateWithoutCandidatesInput[]
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput | ElectionCreateOrConnectWithoutCandidatesInput[]
    connect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
  }

  export type VotingResultUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput> | VotingResultCreateWithoutCandidateInput[] | VotingResultUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutCandidateInput | VotingResultCreateOrConnectWithoutCandidateInput[]
    createMany?: VotingResultCreateManyCandidateInputEnvelope
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
  }

  export type CandidateVoteUncheckedCreateNestedManyWithoutCandidateInput = {
    create?: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput> | CandidateVoteCreateWithoutCandidateInput[] | CandidateVoteUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutCandidateInput | CandidateVoteCreateOrConnectWithoutCandidateInput[]
    createMany?: CandidateVoteCreateManyCandidateInputEnvelope
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
  }

  export type ElectionUncheckedCreateNestedManyWithoutCandidatesInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput> | ElectionCreateWithoutCandidatesInput[] | ElectionUncheckedCreateWithoutCandidatesInput[]
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput | ElectionCreateOrConnectWithoutCandidatesInput[]
    connect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
  }

  export type VotingResultUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput> | VotingResultCreateWithoutCandidateInput[] | VotingResultUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutCandidateInput | VotingResultCreateOrConnectWithoutCandidateInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutCandidateInput | VotingResultUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: VotingResultCreateManyCandidateInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutCandidateInput | VotingResultUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutCandidateInput | VotingResultUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type CandidateVoteUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput> | CandidateVoteCreateWithoutCandidateInput[] | CandidateVoteUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutCandidateInput | CandidateVoteCreateOrConnectWithoutCandidateInput[]
    upsert?: CandidateVoteUpsertWithWhereUniqueWithoutCandidateInput | CandidateVoteUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: CandidateVoteCreateManyCandidateInputEnvelope
    set?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    disconnect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    delete?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    update?: CandidateVoteUpdateWithWhereUniqueWithoutCandidateInput | CandidateVoteUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: CandidateVoteUpdateManyWithWhereWithoutCandidateInput | CandidateVoteUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
  }

  export type ElectionUpdateManyWithoutCandidatesNestedInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput> | ElectionCreateWithoutCandidatesInput[] | ElectionUncheckedCreateWithoutCandidatesInput[]
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput | ElectionCreateOrConnectWithoutCandidatesInput[]
    upsert?: ElectionUpsertWithWhereUniqueWithoutCandidatesInput | ElectionUpsertWithWhereUniqueWithoutCandidatesInput[]
    set?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    disconnect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    delete?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    connect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    update?: ElectionUpdateWithWhereUniqueWithoutCandidatesInput | ElectionUpdateWithWhereUniqueWithoutCandidatesInput[]
    updateMany?: ElectionUpdateManyWithWhereWithoutCandidatesInput | ElectionUpdateManyWithWhereWithoutCandidatesInput[]
    deleteMany?: ElectionScalarWhereInput | ElectionScalarWhereInput[]
  }

  export type VotingResultUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput> | VotingResultCreateWithoutCandidateInput[] | VotingResultUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: VotingResultCreateOrConnectWithoutCandidateInput | VotingResultCreateOrConnectWithoutCandidateInput[]
    upsert?: VotingResultUpsertWithWhereUniqueWithoutCandidateInput | VotingResultUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: VotingResultCreateManyCandidateInputEnvelope
    set?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    disconnect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    delete?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    connect?: VotingResultWhereUniqueInput | VotingResultWhereUniqueInput[]
    update?: VotingResultUpdateWithWhereUniqueWithoutCandidateInput | VotingResultUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: VotingResultUpdateManyWithWhereWithoutCandidateInput | VotingResultUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
  }

  export type CandidateVoteUncheckedUpdateManyWithoutCandidateNestedInput = {
    create?: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput> | CandidateVoteCreateWithoutCandidateInput[] | CandidateVoteUncheckedCreateWithoutCandidateInput[]
    connectOrCreate?: CandidateVoteCreateOrConnectWithoutCandidateInput | CandidateVoteCreateOrConnectWithoutCandidateInput[]
    upsert?: CandidateVoteUpsertWithWhereUniqueWithoutCandidateInput | CandidateVoteUpsertWithWhereUniqueWithoutCandidateInput[]
    createMany?: CandidateVoteCreateManyCandidateInputEnvelope
    set?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    disconnect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    delete?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    connect?: CandidateVoteWhereUniqueInput | CandidateVoteWhereUniqueInput[]
    update?: CandidateVoteUpdateWithWhereUniqueWithoutCandidateInput | CandidateVoteUpdateWithWhereUniqueWithoutCandidateInput[]
    updateMany?: CandidateVoteUpdateManyWithWhereWithoutCandidateInput | CandidateVoteUpdateManyWithWhereWithoutCandidateInput[]
    deleteMany?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
  }

  export type ElectionUncheckedUpdateManyWithoutCandidatesNestedInput = {
    create?: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput> | ElectionCreateWithoutCandidatesInput[] | ElectionUncheckedCreateWithoutCandidatesInput[]
    connectOrCreate?: ElectionCreateOrConnectWithoutCandidatesInput | ElectionCreateOrConnectWithoutCandidatesInput[]
    upsert?: ElectionUpsertWithWhereUniqueWithoutCandidatesInput | ElectionUpsertWithWhereUniqueWithoutCandidatesInput[]
    set?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    disconnect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    delete?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    connect?: ElectionWhereUniqueInput | ElectionWhereUniqueInput[]
    update?: ElectionUpdateWithWhereUniqueWithoutCandidatesInput | ElectionUpdateWithWhereUniqueWithoutCandidatesInput[]
    updateMany?: ElectionUpdateManyWithWhereWithoutCandidatesInput | ElectionUpdateManyWithWhereWithoutCandidatesInput[]
    deleteMany?: ElectionScalarWhereInput | ElectionScalarWhereInput[]
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type VotingResultCreateWithoutElectionInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidate?: CandidateCreateNestedOneWithoutVotingResultsInput
    votingMachine: VotingMachineCreateNestedOneWithoutVotingResultsInput
  }

  export type VotingResultUncheckedCreateWithoutElectionInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    machineId: string
  }

  export type VotingResultCreateOrConnectWithoutElectionInput = {
    where: VotingResultWhereUniqueInput
    create: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput>
  }

  export type VotingResultCreateManyElectionInputEnvelope = {
    data: VotingResultCreateManyElectionInput | VotingResultCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type TransmissionReportCreateWithoutElectionInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    votingMachine: VotingMachineCreateNestedOneWithoutTransmissionsInput
    candidateVotes?: CandidateVoteCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportUncheckedCreateWithoutElectionInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    machineId: string
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportCreateOrConnectWithoutElectionInput = {
    where: TransmissionReportWhereUniqueInput
    create: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput>
  }

  export type TransmissionReportCreateManyElectionInputEnvelope = {
    data: TransmissionReportCreateManyElectionInput | TransmissionReportCreateManyElectionInput[]
    skipDuplicates?: boolean
  }

  export type CandidateCreateWithoutElectionsInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultCreateNestedManyWithoutCandidateInput
    candidateVotes?: CandidateVoteCreateNestedManyWithoutCandidateInput
  }

  export type CandidateUncheckedCreateWithoutElectionsInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutCandidateInput
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutCandidateInput
  }

  export type CandidateCreateOrConnectWithoutElectionsInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput>
  }

  export type VotingResultUpsertWithWhereUniqueWithoutElectionInput = {
    where: VotingResultWhereUniqueInput
    update: XOR<VotingResultUpdateWithoutElectionInput, VotingResultUncheckedUpdateWithoutElectionInput>
    create: XOR<VotingResultCreateWithoutElectionInput, VotingResultUncheckedCreateWithoutElectionInput>
  }

  export type VotingResultUpdateWithWhereUniqueWithoutElectionInput = {
    where: VotingResultWhereUniqueInput
    data: XOR<VotingResultUpdateWithoutElectionInput, VotingResultUncheckedUpdateWithoutElectionInput>
  }

  export type VotingResultUpdateManyWithWhereWithoutElectionInput = {
    where: VotingResultScalarWhereInput
    data: XOR<VotingResultUpdateManyMutationInput, VotingResultUncheckedUpdateManyWithoutElectionInput>
  }

  export type VotingResultScalarWhereInput = {
    AND?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
    OR?: VotingResultScalarWhereInput[]
    NOT?: VotingResultScalarWhereInput | VotingResultScalarWhereInput[]
    id?: StringFilter<"VotingResult"> | string
    timestamp?: DateTimeFilter<"VotingResult"> | Date | string
    totalVotes?: IntFilter<"VotingResult"> | number
    candidateId?: StringNullableFilter<"VotingResult"> | string | null
    machineId?: StringFilter<"VotingResult"> | string
    electionId?: StringFilter<"VotingResult"> | string
  }

  export type TransmissionReportUpsertWithWhereUniqueWithoutElectionInput = {
    where: TransmissionReportWhereUniqueInput
    update: XOR<TransmissionReportUpdateWithoutElectionInput, TransmissionReportUncheckedUpdateWithoutElectionInput>
    create: XOR<TransmissionReportCreateWithoutElectionInput, TransmissionReportUncheckedCreateWithoutElectionInput>
  }

  export type TransmissionReportUpdateWithWhereUniqueWithoutElectionInput = {
    where: TransmissionReportWhereUniqueInput
    data: XOR<TransmissionReportUpdateWithoutElectionInput, TransmissionReportUncheckedUpdateWithoutElectionInput>
  }

  export type TransmissionReportUpdateManyWithWhereWithoutElectionInput = {
    where: TransmissionReportScalarWhereInput
    data: XOR<TransmissionReportUpdateManyMutationInput, TransmissionReportUncheckedUpdateManyWithoutElectionInput>
  }

  export type TransmissionReportScalarWhereInput = {
    AND?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
    OR?: TransmissionReportScalarWhereInput[]
    NOT?: TransmissionReportScalarWhereInput | TransmissionReportScalarWhereInput[]
    id?: StringFilter<"TransmissionReport"> | string
    createdAt?: DateTimeFilter<"TransmissionReport"> | Date | string
    totalVoters?: IntFilter<"TransmissionReport"> | number
    blankVotes?: IntFilter<"TransmissionReport"> | number
    nullVotes?: IntFilter<"TransmissionReport"> | number
    hashSignature?: StringFilter<"TransmissionReport"> | string
    status?: StringFilter<"TransmissionReport"> | string
    machineId?: StringFilter<"TransmissionReport"> | string
    electionId?: StringFilter<"TransmissionReport"> | string
  }

  export type CandidateUpsertWithWhereUniqueWithoutElectionsInput = {
    where: CandidateWhereUniqueInput
    update: XOR<CandidateUpdateWithoutElectionsInput, CandidateUncheckedUpdateWithoutElectionsInput>
    create: XOR<CandidateCreateWithoutElectionsInput, CandidateUncheckedCreateWithoutElectionsInput>
  }

  export type CandidateUpdateWithWhereUniqueWithoutElectionsInput = {
    where: CandidateWhereUniqueInput
    data: XOR<CandidateUpdateWithoutElectionsInput, CandidateUncheckedUpdateWithoutElectionsInput>
  }

  export type CandidateUpdateManyWithWhereWithoutElectionsInput = {
    where: CandidateScalarWhereInput
    data: XOR<CandidateUpdateManyMutationInput, CandidateUncheckedUpdateManyWithoutElectionsInput>
  }

  export type CandidateScalarWhereInput = {
    AND?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
    OR?: CandidateScalarWhereInput[]
    NOT?: CandidateScalarWhereInput | CandidateScalarWhereInput[]
    id?: StringFilter<"Candidate"> | string
    name?: StringFilter<"Candidate"> | string
    party?: StringFilter<"Candidate"> | string
    createdAt?: DateTimeFilter<"Candidate"> | Date | string
  }

  export type VotingTableCreateWithoutMachineInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenter: VotingCenterCreateNestedOneWithoutVotingTablesInput
  }

  export type VotingTableUncheckedCreateWithoutMachineInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenterId: string
  }

  export type VotingTableCreateOrConnectWithoutMachineInput = {
    where: VotingTableWhereUniqueInput
    create: XOR<VotingTableCreateWithoutMachineInput, VotingTableUncheckedCreateWithoutMachineInput>
  }

  export type VotingResultCreateWithoutVotingMachineInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidate?: CandidateCreateNestedOneWithoutVotingResultsInput
    election: ElectionCreateNestedOneWithoutResultsInput
  }

  export type VotingResultUncheckedCreateWithoutVotingMachineInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    electionId: string
  }

  export type VotingResultCreateOrConnectWithoutVotingMachineInput = {
    where: VotingResultWhereUniqueInput
    create: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput>
  }

  export type VotingResultCreateManyVotingMachineInputEnvelope = {
    data: VotingResultCreateManyVotingMachineInput | VotingResultCreateManyVotingMachineInput[]
    skipDuplicates?: boolean
  }

  export type TransmissionReportCreateWithoutVotingMachineInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    election: ElectionCreateNestedOneWithoutTransmissionsInput
    candidateVotes?: CandidateVoteCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportUncheckedCreateWithoutVotingMachineInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    electionId: string
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutTransmissionInput
  }

  export type TransmissionReportCreateOrConnectWithoutVotingMachineInput = {
    where: TransmissionReportWhereUniqueInput
    create: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput>
  }

  export type TransmissionReportCreateManyVotingMachineInputEnvelope = {
    data: TransmissionReportCreateManyVotingMachineInput | TransmissionReportCreateManyVotingMachineInput[]
    skipDuplicates?: boolean
  }

  export type VotingTableUpsertWithoutMachineInput = {
    update: XOR<VotingTableUpdateWithoutMachineInput, VotingTableUncheckedUpdateWithoutMachineInput>
    create: XOR<VotingTableCreateWithoutMachineInput, VotingTableUncheckedCreateWithoutMachineInput>
    where?: VotingTableWhereInput
  }

  export type VotingTableUpdateToOneWithWhereWithoutMachineInput = {
    where?: VotingTableWhereInput
    data: XOR<VotingTableUpdateWithoutMachineInput, VotingTableUncheckedUpdateWithoutMachineInput>
  }

  export type VotingTableUpdateWithoutMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenter?: VotingCenterUpdateOneRequiredWithoutVotingTablesNestedInput
  }

  export type VotingTableUncheckedUpdateWithoutMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenterId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultUpsertWithWhereUniqueWithoutVotingMachineInput = {
    where: VotingResultWhereUniqueInput
    update: XOR<VotingResultUpdateWithoutVotingMachineInput, VotingResultUncheckedUpdateWithoutVotingMachineInput>
    create: XOR<VotingResultCreateWithoutVotingMachineInput, VotingResultUncheckedCreateWithoutVotingMachineInput>
  }

  export type VotingResultUpdateWithWhereUniqueWithoutVotingMachineInput = {
    where: VotingResultWhereUniqueInput
    data: XOR<VotingResultUpdateWithoutVotingMachineInput, VotingResultUncheckedUpdateWithoutVotingMachineInput>
  }

  export type VotingResultUpdateManyWithWhereWithoutVotingMachineInput = {
    where: VotingResultScalarWhereInput
    data: XOR<VotingResultUpdateManyMutationInput, VotingResultUncheckedUpdateManyWithoutVotingMachineInput>
  }

  export type TransmissionReportUpsertWithWhereUniqueWithoutVotingMachineInput = {
    where: TransmissionReportWhereUniqueInput
    update: XOR<TransmissionReportUpdateWithoutVotingMachineInput, TransmissionReportUncheckedUpdateWithoutVotingMachineInput>
    create: XOR<TransmissionReportCreateWithoutVotingMachineInput, TransmissionReportUncheckedCreateWithoutVotingMachineInput>
  }

  export type TransmissionReportUpdateWithWhereUniqueWithoutVotingMachineInput = {
    where: TransmissionReportWhereUniqueInput
    data: XOR<TransmissionReportUpdateWithoutVotingMachineInput, TransmissionReportUncheckedUpdateWithoutVotingMachineInput>
  }

  export type TransmissionReportUpdateManyWithWhereWithoutVotingMachineInput = {
    where: TransmissionReportScalarWhereInput
    data: XOR<TransmissionReportUpdateManyMutationInput, TransmissionReportUncheckedUpdateManyWithoutVotingMachineInput>
  }

  export type VotingMachineCreateWithoutTableInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    votingResults?: VotingResultCreateNestedManyWithoutVotingMachineInput
    transmissions?: TransmissionReportCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineUncheckedCreateWithoutTableInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutVotingMachineInput
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineCreateOrConnectWithoutTableInput = {
    where: VotingMachineWhereUniqueInput
    create: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
  }

  export type VotingCenterCreateWithoutVotingTablesInput = {
    id?: string
    description: string
    createdAt?: Date | string
    municipality: VotingMunicipalityCreateNestedOneWithoutVotingCentersInput
  }

  export type VotingCenterUncheckedCreateWithoutVotingTablesInput = {
    id?: string
    description: string
    createdAt?: Date | string
    municipalityId: string
  }

  export type VotingCenterCreateOrConnectWithoutVotingTablesInput = {
    where: VotingCenterWhereUniqueInput
    create: XOR<VotingCenterCreateWithoutVotingTablesInput, VotingCenterUncheckedCreateWithoutVotingTablesInput>
  }

  export type VotingMachineUpsertWithoutTableInput = {
    update: XOR<VotingMachineUpdateWithoutTableInput, VotingMachineUncheckedUpdateWithoutTableInput>
    create: XOR<VotingMachineCreateWithoutTableInput, VotingMachineUncheckedCreateWithoutTableInput>
    where?: VotingMachineWhereInput
  }

  export type VotingMachineUpdateToOneWithWhereWithoutTableInput = {
    where?: VotingMachineWhereInput
    data: XOR<VotingMachineUpdateWithoutTableInput, VotingMachineUncheckedUpdateWithoutTableInput>
  }

  export type VotingMachineUpdateWithoutTableInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUpdateManyWithoutVotingMachineNestedInput
    transmissions?: TransmissionReportUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingMachineUncheckedUpdateWithoutTableInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutVotingMachineNestedInput
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingCenterUpsertWithoutVotingTablesInput = {
    update: XOR<VotingCenterUpdateWithoutVotingTablesInput, VotingCenterUncheckedUpdateWithoutVotingTablesInput>
    create: XOR<VotingCenterCreateWithoutVotingTablesInput, VotingCenterUncheckedCreateWithoutVotingTablesInput>
    where?: VotingCenterWhereInput
  }

  export type VotingCenterUpdateToOneWithWhereWithoutVotingTablesInput = {
    where?: VotingCenterWhereInput
    data: XOR<VotingCenterUpdateWithoutVotingTablesInput, VotingCenterUncheckedUpdateWithoutVotingTablesInput>
  }

  export type VotingCenterUpdateWithoutVotingTablesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    municipality?: VotingMunicipalityUpdateOneRequiredWithoutVotingCentersNestedInput
  }

  export type VotingCenterUncheckedUpdateWithoutVotingTablesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    municipalityId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingTableCreateWithoutVotingCenterInput = {
    id?: string
    description: string
    createdAt?: Date | string
    machine?: VotingMachineCreateNestedOneWithoutTableInput
  }

  export type VotingTableUncheckedCreateWithoutVotingCenterInput = {
    id?: string
    description: string
    createdAt?: Date | string
    machine?: VotingMachineUncheckedCreateNestedOneWithoutTableInput
  }

  export type VotingTableCreateOrConnectWithoutVotingCenterInput = {
    where: VotingTableWhereUniqueInput
    create: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput>
  }

  export type VotingTableCreateManyVotingCenterInputEnvelope = {
    data: VotingTableCreateManyVotingCenterInput | VotingTableCreateManyVotingCenterInput[]
    skipDuplicates?: boolean
  }

  export type VotingMunicipalityCreateWithoutVotingCentersInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingState: VotingStateCreateNestedOneWithoutVotingMunicipalitiesInput
  }

  export type VotingMunicipalityUncheckedCreateWithoutVotingCentersInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingStateId: string
  }

  export type VotingMunicipalityCreateOrConnectWithoutVotingCentersInput = {
    where: VotingMunicipalityWhereUniqueInput
    create: XOR<VotingMunicipalityCreateWithoutVotingCentersInput, VotingMunicipalityUncheckedCreateWithoutVotingCentersInput>
  }

  export type VotingTableUpsertWithWhereUniqueWithoutVotingCenterInput = {
    where: VotingTableWhereUniqueInput
    update: XOR<VotingTableUpdateWithoutVotingCenterInput, VotingTableUncheckedUpdateWithoutVotingCenterInput>
    create: XOR<VotingTableCreateWithoutVotingCenterInput, VotingTableUncheckedCreateWithoutVotingCenterInput>
  }

  export type VotingTableUpdateWithWhereUniqueWithoutVotingCenterInput = {
    where: VotingTableWhereUniqueInput
    data: XOR<VotingTableUpdateWithoutVotingCenterInput, VotingTableUncheckedUpdateWithoutVotingCenterInput>
  }

  export type VotingTableUpdateManyWithWhereWithoutVotingCenterInput = {
    where: VotingTableScalarWhereInput
    data: XOR<VotingTableUpdateManyMutationInput, VotingTableUncheckedUpdateManyWithoutVotingCenterInput>
  }

  export type VotingTableScalarWhereInput = {
    AND?: VotingTableScalarWhereInput | VotingTableScalarWhereInput[]
    OR?: VotingTableScalarWhereInput[]
    NOT?: VotingTableScalarWhereInput | VotingTableScalarWhereInput[]
    id?: StringFilter<"VotingTable"> | string
    description?: StringFilter<"VotingTable"> | string
    createdAt?: DateTimeFilter<"VotingTable"> | Date | string
    votingCenterId?: StringFilter<"VotingTable"> | string
  }

  export type VotingMunicipalityUpsertWithoutVotingCentersInput = {
    update: XOR<VotingMunicipalityUpdateWithoutVotingCentersInput, VotingMunicipalityUncheckedUpdateWithoutVotingCentersInput>
    create: XOR<VotingMunicipalityCreateWithoutVotingCentersInput, VotingMunicipalityUncheckedCreateWithoutVotingCentersInput>
    where?: VotingMunicipalityWhereInput
  }

  export type VotingMunicipalityUpdateToOneWithWhereWithoutVotingCentersInput = {
    where?: VotingMunicipalityWhereInput
    data: XOR<VotingMunicipalityUpdateWithoutVotingCentersInput, VotingMunicipalityUncheckedUpdateWithoutVotingCentersInput>
  }

  export type VotingMunicipalityUpdateWithoutVotingCentersInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingState?: VotingStateUpdateOneRequiredWithoutVotingMunicipalitiesNestedInput
  }

  export type VotingMunicipalityUncheckedUpdateWithoutVotingCentersInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingStateId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingCenterCreateWithoutMunicipalityInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingTables?: VotingTableCreateNestedManyWithoutVotingCenterInput
  }

  export type VotingCenterUncheckedCreateWithoutMunicipalityInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingTables?: VotingTableUncheckedCreateNestedManyWithoutVotingCenterInput
  }

  export type VotingCenterCreateOrConnectWithoutMunicipalityInput = {
    where: VotingCenterWhereUniqueInput
    create: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput>
  }

  export type VotingCenterCreateManyMunicipalityInputEnvelope = {
    data: VotingCenterCreateManyMunicipalityInput | VotingCenterCreateManyMunicipalityInput[]
    skipDuplicates?: boolean
  }

  export type VotingStateCreateWithoutVotingMunicipalitiesInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingStateUncheckedCreateWithoutVotingMunicipalitiesInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingStateCreateOrConnectWithoutVotingMunicipalitiesInput = {
    where: VotingStateWhereUniqueInput
    create: XOR<VotingStateCreateWithoutVotingMunicipalitiesInput, VotingStateUncheckedCreateWithoutVotingMunicipalitiesInput>
  }

  export type VotingCenterUpsertWithWhereUniqueWithoutMunicipalityInput = {
    where: VotingCenterWhereUniqueInput
    update: XOR<VotingCenterUpdateWithoutMunicipalityInput, VotingCenterUncheckedUpdateWithoutMunicipalityInput>
    create: XOR<VotingCenterCreateWithoutMunicipalityInput, VotingCenterUncheckedCreateWithoutMunicipalityInput>
  }

  export type VotingCenterUpdateWithWhereUniqueWithoutMunicipalityInput = {
    where: VotingCenterWhereUniqueInput
    data: XOR<VotingCenterUpdateWithoutMunicipalityInput, VotingCenterUncheckedUpdateWithoutMunicipalityInput>
  }

  export type VotingCenterUpdateManyWithWhereWithoutMunicipalityInput = {
    where: VotingCenterScalarWhereInput
    data: XOR<VotingCenterUpdateManyMutationInput, VotingCenterUncheckedUpdateManyWithoutMunicipalityInput>
  }

  export type VotingCenterScalarWhereInput = {
    AND?: VotingCenterScalarWhereInput | VotingCenterScalarWhereInput[]
    OR?: VotingCenterScalarWhereInput[]
    NOT?: VotingCenterScalarWhereInput | VotingCenterScalarWhereInput[]
    id?: StringFilter<"VotingCenter"> | string
    description?: StringFilter<"VotingCenter"> | string
    createdAt?: DateTimeFilter<"VotingCenter"> | Date | string
    municipalityId?: StringFilter<"VotingCenter"> | string
  }

  export type VotingStateUpsertWithoutVotingMunicipalitiesInput = {
    update: XOR<VotingStateUpdateWithoutVotingMunicipalitiesInput, VotingStateUncheckedUpdateWithoutVotingMunicipalitiesInput>
    create: XOR<VotingStateCreateWithoutVotingMunicipalitiesInput, VotingStateUncheckedCreateWithoutVotingMunicipalitiesInput>
    where?: VotingStateWhereInput
  }

  export type VotingStateUpdateToOneWithWhereWithoutVotingMunicipalitiesInput = {
    where?: VotingStateWhereInput
    data: XOR<VotingStateUpdateWithoutVotingMunicipalitiesInput, VotingStateUncheckedUpdateWithoutVotingMunicipalitiesInput>
  }

  export type VotingStateUpdateWithoutVotingMunicipalitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingStateUncheckedUpdateWithoutVotingMunicipalitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingMunicipalityCreateWithoutVotingStateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenters?: VotingCenterCreateNestedManyWithoutMunicipalityInput
  }

  export type VotingMunicipalityUncheckedCreateWithoutVotingStateInput = {
    id?: string
    description: string
    createdAt?: Date | string
    votingCenters?: VotingCenterUncheckedCreateNestedManyWithoutMunicipalityInput
  }

  export type VotingMunicipalityCreateOrConnectWithoutVotingStateInput = {
    where: VotingMunicipalityWhereUniqueInput
    create: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput>
  }

  export type VotingMunicipalityCreateManyVotingStateInputEnvelope = {
    data: VotingMunicipalityCreateManyVotingStateInput | VotingMunicipalityCreateManyVotingStateInput[]
    skipDuplicates?: boolean
  }

  export type VotingMunicipalityUpsertWithWhereUniqueWithoutVotingStateInput = {
    where: VotingMunicipalityWhereUniqueInput
    update: XOR<VotingMunicipalityUpdateWithoutVotingStateInput, VotingMunicipalityUncheckedUpdateWithoutVotingStateInput>
    create: XOR<VotingMunicipalityCreateWithoutVotingStateInput, VotingMunicipalityUncheckedCreateWithoutVotingStateInput>
  }

  export type VotingMunicipalityUpdateWithWhereUniqueWithoutVotingStateInput = {
    where: VotingMunicipalityWhereUniqueInput
    data: XOR<VotingMunicipalityUpdateWithoutVotingStateInput, VotingMunicipalityUncheckedUpdateWithoutVotingStateInput>
  }

  export type VotingMunicipalityUpdateManyWithWhereWithoutVotingStateInput = {
    where: VotingMunicipalityScalarWhereInput
    data: XOR<VotingMunicipalityUpdateManyMutationInput, VotingMunicipalityUncheckedUpdateManyWithoutVotingStateInput>
  }

  export type VotingMunicipalityScalarWhereInput = {
    AND?: VotingMunicipalityScalarWhereInput | VotingMunicipalityScalarWhereInput[]
    OR?: VotingMunicipalityScalarWhereInput[]
    NOT?: VotingMunicipalityScalarWhereInput | VotingMunicipalityScalarWhereInput[]
    id?: StringFilter<"VotingMunicipality"> | string
    description?: StringFilter<"VotingMunicipality"> | string
    createdAt?: DateTimeFilter<"VotingMunicipality"> | Date | string
    votingStateId?: StringFilter<"VotingMunicipality"> | string
  }

  export type CandidateCreateWithoutVotingResultsInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    candidateVotes?: CandidateVoteCreateNestedManyWithoutCandidateInput
    elections?: ElectionCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateUncheckedCreateWithoutVotingResultsInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    candidateVotes?: CandidateVoteUncheckedCreateNestedManyWithoutCandidateInput
    elections?: ElectionUncheckedCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateCreateOrConnectWithoutVotingResultsInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutVotingResultsInput, CandidateUncheckedCreateWithoutVotingResultsInput>
  }

  export type VotingMachineCreateWithoutVotingResultsInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    table: VotingTableCreateNestedOneWithoutMachineInput
    transmissions?: TransmissionReportCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineUncheckedCreateWithoutVotingResultsInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    tableId: string
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineCreateOrConnectWithoutVotingResultsInput = {
    where: VotingMachineWhereUniqueInput
    create: XOR<VotingMachineCreateWithoutVotingResultsInput, VotingMachineUncheckedCreateWithoutVotingResultsInput>
  }

  export type ElectionCreateWithoutResultsInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    transmissions?: TransmissionReportCreateNestedManyWithoutElectionInput
    candidates?: CandidateCreateNestedManyWithoutElectionsInput
  }

  export type ElectionUncheckedCreateWithoutResultsInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutElectionInput
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionsInput
  }

  export type ElectionCreateOrConnectWithoutResultsInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutResultsInput, ElectionUncheckedCreateWithoutResultsInput>
  }

  export type CandidateUpsertWithoutVotingResultsInput = {
    update: XOR<CandidateUpdateWithoutVotingResultsInput, CandidateUncheckedUpdateWithoutVotingResultsInput>
    create: XOR<CandidateCreateWithoutVotingResultsInput, CandidateUncheckedCreateWithoutVotingResultsInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutVotingResultsInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutVotingResultsInput, CandidateUncheckedUpdateWithoutVotingResultsInput>
  }

  export type CandidateUpdateWithoutVotingResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateVotes?: CandidateVoteUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUpdateManyWithoutCandidatesNestedInput
  }

  export type CandidateUncheckedUpdateWithoutVotingResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUncheckedUpdateManyWithoutCandidatesNestedInput
  }

  export type VotingMachineUpsertWithoutVotingResultsInput = {
    update: XOR<VotingMachineUpdateWithoutVotingResultsInput, VotingMachineUncheckedUpdateWithoutVotingResultsInput>
    create: XOR<VotingMachineCreateWithoutVotingResultsInput, VotingMachineUncheckedCreateWithoutVotingResultsInput>
    where?: VotingMachineWhereInput
  }

  export type VotingMachineUpdateToOneWithWhereWithoutVotingResultsInput = {
    where?: VotingMachineWhereInput
    data: XOR<VotingMachineUpdateWithoutVotingResultsInput, VotingMachineUncheckedUpdateWithoutVotingResultsInput>
  }

  export type VotingMachineUpdateWithoutVotingResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    table?: VotingTableUpdateOneRequiredWithoutMachineNestedInput
    transmissions?: TransmissionReportUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingMachineUncheckedUpdateWithoutVotingResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: StringFieldUpdateOperationsInput | string
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutVotingMachineNestedInput
  }

  export type ElectionUpsertWithoutResultsInput = {
    update: XOR<ElectionUpdateWithoutResultsInput, ElectionUncheckedUpdateWithoutResultsInput>
    create: XOR<ElectionCreateWithoutResultsInput, ElectionUncheckedCreateWithoutResultsInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutResultsInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutResultsInput, ElectionUncheckedUpdateWithoutResultsInput>
  }

  export type ElectionUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    transmissions?: TransmissionReportUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUpdateManyWithoutElectionsNestedInput
  }

  export type ElectionUncheckedUpdateWithoutResultsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUncheckedUpdateManyWithoutElectionsNestedInput
  }

  export type VotingMachineCreateWithoutTransmissionsInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    table: VotingTableCreateNestedOneWithoutMachineInput
    votingResults?: VotingResultCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineUncheckedCreateWithoutTransmissionsInput = {
    id?: string
    fingerprint: string
    createdAt?: Date | string
    tableId: string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutVotingMachineInput
  }

  export type VotingMachineCreateOrConnectWithoutTransmissionsInput = {
    where: VotingMachineWhereUniqueInput
    create: XOR<VotingMachineCreateWithoutTransmissionsInput, VotingMachineUncheckedCreateWithoutTransmissionsInput>
  }

  export type ElectionCreateWithoutTransmissionsInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultCreateNestedManyWithoutElectionInput
    candidates?: CandidateCreateNestedManyWithoutElectionsInput
  }

  export type ElectionUncheckedCreateWithoutTransmissionsInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultUncheckedCreateNestedManyWithoutElectionInput
    candidates?: CandidateUncheckedCreateNestedManyWithoutElectionsInput
  }

  export type ElectionCreateOrConnectWithoutTransmissionsInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutTransmissionsInput, ElectionUncheckedCreateWithoutTransmissionsInput>
  }

  export type CandidateVoteCreateWithoutTransmissionInput = {
    id?: string
    votes: number
    candidate: CandidateCreateNestedOneWithoutCandidateVotesInput
  }

  export type CandidateVoteUncheckedCreateWithoutTransmissionInput = {
    id?: string
    votes: number
    candidateId: string
  }

  export type CandidateVoteCreateOrConnectWithoutTransmissionInput = {
    where: CandidateVoteWhereUniqueInput
    create: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput>
  }

  export type CandidateVoteCreateManyTransmissionInputEnvelope = {
    data: CandidateVoteCreateManyTransmissionInput | CandidateVoteCreateManyTransmissionInput[]
    skipDuplicates?: boolean
  }

  export type VotingMachineUpsertWithoutTransmissionsInput = {
    update: XOR<VotingMachineUpdateWithoutTransmissionsInput, VotingMachineUncheckedUpdateWithoutTransmissionsInput>
    create: XOR<VotingMachineCreateWithoutTransmissionsInput, VotingMachineUncheckedCreateWithoutTransmissionsInput>
    where?: VotingMachineWhereInput
  }

  export type VotingMachineUpdateToOneWithWhereWithoutTransmissionsInput = {
    where?: VotingMachineWhereInput
    data: XOR<VotingMachineUpdateWithoutTransmissionsInput, VotingMachineUncheckedUpdateWithoutTransmissionsInput>
  }

  export type VotingMachineUpdateWithoutTransmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    table?: VotingTableUpdateOneRequiredWithoutMachineNestedInput
    votingResults?: VotingResultUpdateManyWithoutVotingMachineNestedInput
  }

  export type VotingMachineUncheckedUpdateWithoutTransmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    fingerprint?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    tableId?: StringFieldUpdateOperationsInput | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutVotingMachineNestedInput
  }

  export type ElectionUpsertWithoutTransmissionsInput = {
    update: XOR<ElectionUpdateWithoutTransmissionsInput, ElectionUncheckedUpdateWithoutTransmissionsInput>
    create: XOR<ElectionCreateWithoutTransmissionsInput, ElectionUncheckedCreateWithoutTransmissionsInput>
    where?: ElectionWhereInput
  }

  export type ElectionUpdateToOneWithWhereWithoutTransmissionsInput = {
    where?: ElectionWhereInput
    data: XOR<ElectionUpdateWithoutTransmissionsInput, ElectionUncheckedUpdateWithoutTransmissionsInput>
  }

  export type ElectionUpdateWithoutTransmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUpdateManyWithoutElectionsNestedInput
  }

  export type ElectionUncheckedUpdateWithoutTransmissionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUncheckedUpdateManyWithoutElectionNestedInput
    candidates?: CandidateUncheckedUpdateManyWithoutElectionsNestedInput
  }

  export type CandidateVoteUpsertWithWhereUniqueWithoutTransmissionInput = {
    where: CandidateVoteWhereUniqueInput
    update: XOR<CandidateVoteUpdateWithoutTransmissionInput, CandidateVoteUncheckedUpdateWithoutTransmissionInput>
    create: XOR<CandidateVoteCreateWithoutTransmissionInput, CandidateVoteUncheckedCreateWithoutTransmissionInput>
  }

  export type CandidateVoteUpdateWithWhereUniqueWithoutTransmissionInput = {
    where: CandidateVoteWhereUniqueInput
    data: XOR<CandidateVoteUpdateWithoutTransmissionInput, CandidateVoteUncheckedUpdateWithoutTransmissionInput>
  }

  export type CandidateVoteUpdateManyWithWhereWithoutTransmissionInput = {
    where: CandidateVoteScalarWhereInput
    data: XOR<CandidateVoteUpdateManyMutationInput, CandidateVoteUncheckedUpdateManyWithoutTransmissionInput>
  }

  export type CandidateVoteScalarWhereInput = {
    AND?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
    OR?: CandidateVoteScalarWhereInput[]
    NOT?: CandidateVoteScalarWhereInput | CandidateVoteScalarWhereInput[]
    id?: StringFilter<"CandidateVote"> | string
    votes?: IntFilter<"CandidateVote"> | number
    transmissionId?: StringFilter<"CandidateVote"> | string
    candidateId?: StringFilter<"CandidateVote"> | string
  }

  export type TransmissionReportCreateWithoutCandidateVotesInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    votingMachine: VotingMachineCreateNestedOneWithoutTransmissionsInput
    election: ElectionCreateNestedOneWithoutTransmissionsInput
  }

  export type TransmissionReportUncheckedCreateWithoutCandidateVotesInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    machineId: string
    electionId: string
  }

  export type TransmissionReportCreateOrConnectWithoutCandidateVotesInput = {
    where: TransmissionReportWhereUniqueInput
    create: XOR<TransmissionReportCreateWithoutCandidateVotesInput, TransmissionReportUncheckedCreateWithoutCandidateVotesInput>
  }

  export type CandidateCreateWithoutCandidateVotesInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultCreateNestedManyWithoutCandidateInput
    elections?: ElectionCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateUncheckedCreateWithoutCandidateVotesInput = {
    id?: string
    name: string
    party: string
    createdAt?: Date | string
    votingResults?: VotingResultUncheckedCreateNestedManyWithoutCandidateInput
    elections?: ElectionUncheckedCreateNestedManyWithoutCandidatesInput
  }

  export type CandidateCreateOrConnectWithoutCandidateVotesInput = {
    where: CandidateWhereUniqueInput
    create: XOR<CandidateCreateWithoutCandidateVotesInput, CandidateUncheckedCreateWithoutCandidateVotesInput>
  }

  export type TransmissionReportUpsertWithoutCandidateVotesInput = {
    update: XOR<TransmissionReportUpdateWithoutCandidateVotesInput, TransmissionReportUncheckedUpdateWithoutCandidateVotesInput>
    create: XOR<TransmissionReportCreateWithoutCandidateVotesInput, TransmissionReportUncheckedCreateWithoutCandidateVotesInput>
    where?: TransmissionReportWhereInput
  }

  export type TransmissionReportUpdateToOneWithWhereWithoutCandidateVotesInput = {
    where?: TransmissionReportWhereInput
    data: XOR<TransmissionReportUpdateWithoutCandidateVotesInput, TransmissionReportUncheckedUpdateWithoutCandidateVotesInput>
  }

  export type TransmissionReportUpdateWithoutCandidateVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    votingMachine?: VotingMachineUpdateOneRequiredWithoutTransmissionsNestedInput
    election?: ElectionUpdateOneRequiredWithoutTransmissionsNestedInput
  }

  export type TransmissionReportUncheckedUpdateWithoutCandidateVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateUpsertWithoutCandidateVotesInput = {
    update: XOR<CandidateUpdateWithoutCandidateVotesInput, CandidateUncheckedUpdateWithoutCandidateVotesInput>
    create: XOR<CandidateCreateWithoutCandidateVotesInput, CandidateUncheckedCreateWithoutCandidateVotesInput>
    where?: CandidateWhereInput
  }

  export type CandidateUpdateToOneWithWhereWithoutCandidateVotesInput = {
    where?: CandidateWhereInput
    data: XOR<CandidateUpdateWithoutCandidateVotesInput, CandidateUncheckedUpdateWithoutCandidateVotesInput>
  }

  export type CandidateUpdateWithoutCandidateVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUpdateManyWithoutCandidatesNestedInput
  }

  export type CandidateUncheckedUpdateWithoutCandidateVotesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutCandidateNestedInput
    elections?: ElectionUncheckedUpdateManyWithoutCandidatesNestedInput
  }

  export type VotingResultCreateWithoutCandidateInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    votingMachine: VotingMachineCreateNestedOneWithoutVotingResultsInput
    election: ElectionCreateNestedOneWithoutResultsInput
  }

  export type VotingResultUncheckedCreateWithoutCandidateInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    machineId: string
    electionId: string
  }

  export type VotingResultCreateOrConnectWithoutCandidateInput = {
    where: VotingResultWhereUniqueInput
    create: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput>
  }

  export type VotingResultCreateManyCandidateInputEnvelope = {
    data: VotingResultCreateManyCandidateInput | VotingResultCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type CandidateVoteCreateWithoutCandidateInput = {
    id?: string
    votes: number
    transmission: TransmissionReportCreateNestedOneWithoutCandidateVotesInput
  }

  export type CandidateVoteUncheckedCreateWithoutCandidateInput = {
    id?: string
    votes: number
    transmissionId: string
  }

  export type CandidateVoteCreateOrConnectWithoutCandidateInput = {
    where: CandidateVoteWhereUniqueInput
    create: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput>
  }

  export type CandidateVoteCreateManyCandidateInputEnvelope = {
    data: CandidateVoteCreateManyCandidateInput | CandidateVoteCreateManyCandidateInput[]
    skipDuplicates?: boolean
  }

  export type ElectionCreateWithoutCandidatesInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultCreateNestedManyWithoutElectionInput
    transmissions?: TransmissionReportCreateNestedManyWithoutElectionInput
  }

  export type ElectionUncheckedCreateWithoutCandidatesInput = {
    id?: string
    title: string
    date: Date | string
    isActive?: boolean
    results?: VotingResultUncheckedCreateNestedManyWithoutElectionInput
    transmissions?: TransmissionReportUncheckedCreateNestedManyWithoutElectionInput
  }

  export type ElectionCreateOrConnectWithoutCandidatesInput = {
    where: ElectionWhereUniqueInput
    create: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
  }

  export type VotingResultUpsertWithWhereUniqueWithoutCandidateInput = {
    where: VotingResultWhereUniqueInput
    update: XOR<VotingResultUpdateWithoutCandidateInput, VotingResultUncheckedUpdateWithoutCandidateInput>
    create: XOR<VotingResultCreateWithoutCandidateInput, VotingResultUncheckedCreateWithoutCandidateInput>
  }

  export type VotingResultUpdateWithWhereUniqueWithoutCandidateInput = {
    where: VotingResultWhereUniqueInput
    data: XOR<VotingResultUpdateWithoutCandidateInput, VotingResultUncheckedUpdateWithoutCandidateInput>
  }

  export type VotingResultUpdateManyWithWhereWithoutCandidateInput = {
    where: VotingResultScalarWhereInput
    data: XOR<VotingResultUpdateManyMutationInput, VotingResultUncheckedUpdateManyWithoutCandidateInput>
  }

  export type CandidateVoteUpsertWithWhereUniqueWithoutCandidateInput = {
    where: CandidateVoteWhereUniqueInput
    update: XOR<CandidateVoteUpdateWithoutCandidateInput, CandidateVoteUncheckedUpdateWithoutCandidateInput>
    create: XOR<CandidateVoteCreateWithoutCandidateInput, CandidateVoteUncheckedCreateWithoutCandidateInput>
  }

  export type CandidateVoteUpdateWithWhereUniqueWithoutCandidateInput = {
    where: CandidateVoteWhereUniqueInput
    data: XOR<CandidateVoteUpdateWithoutCandidateInput, CandidateVoteUncheckedUpdateWithoutCandidateInput>
  }

  export type CandidateVoteUpdateManyWithWhereWithoutCandidateInput = {
    where: CandidateVoteScalarWhereInput
    data: XOR<CandidateVoteUpdateManyMutationInput, CandidateVoteUncheckedUpdateManyWithoutCandidateInput>
  }

  export type ElectionUpsertWithWhereUniqueWithoutCandidatesInput = {
    where: ElectionWhereUniqueInput
    update: XOR<ElectionUpdateWithoutCandidatesInput, ElectionUncheckedUpdateWithoutCandidatesInput>
    create: XOR<ElectionCreateWithoutCandidatesInput, ElectionUncheckedCreateWithoutCandidatesInput>
  }

  export type ElectionUpdateWithWhereUniqueWithoutCandidatesInput = {
    where: ElectionWhereUniqueInput
    data: XOR<ElectionUpdateWithoutCandidatesInput, ElectionUncheckedUpdateWithoutCandidatesInput>
  }

  export type ElectionUpdateManyWithWhereWithoutCandidatesInput = {
    where: ElectionScalarWhereInput
    data: XOR<ElectionUpdateManyMutationInput, ElectionUncheckedUpdateManyWithoutCandidatesInput>
  }

  export type ElectionScalarWhereInput = {
    AND?: ElectionScalarWhereInput | ElectionScalarWhereInput[]
    OR?: ElectionScalarWhereInput[]
    NOT?: ElectionScalarWhereInput | ElectionScalarWhereInput[]
    id?: StringFilter<"Election"> | string
    title?: StringFilter<"Election"> | string
    date?: DateTimeFilter<"Election"> | Date | string
    isActive?: BoolFilter<"Election"> | boolean
  }

  export type VotingResultCreateManyElectionInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    machineId: string
  }

  export type TransmissionReportCreateManyElectionInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    machineId: string
  }

  export type VotingResultUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidate?: CandidateUpdateOneWithoutVotingResultsNestedInput
    votingMachine?: VotingMachineUpdateOneRequiredWithoutVotingResultsNestedInput
  }

  export type VotingResultUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    machineId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    machineId?: StringFieldUpdateOperationsInput | string
  }

  export type TransmissionReportUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    votingMachine?: VotingMachineUpdateOneRequiredWithoutTransmissionsNestedInput
    candidateVotes?: CandidateVoteUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportUncheckedUpdateWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    machineId?: StringFieldUpdateOperationsInput | string
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportUncheckedUpdateManyWithoutElectionInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    machineId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateUpdateWithoutElectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUpdateManyWithoutCandidateNestedInput
    candidateVotes?: CandidateVoteUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateWithoutElectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingResults?: VotingResultUncheckedUpdateManyWithoutCandidateNestedInput
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutCandidateNestedInput
  }

  export type CandidateUncheckedUpdateManyWithoutElectionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    party?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingResultCreateManyVotingMachineInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    candidateId?: string | null
    electionId: string
  }

  export type TransmissionReportCreateManyVotingMachineInput = {
    id?: string
    createdAt?: Date | string
    totalVoters: number
    blankVotes?: number
    nullVotes?: number
    hashSignature: string
    status?: string
    electionId: string
  }

  export type VotingResultUpdateWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidate?: CandidateUpdateOneWithoutVotingResultsNestedInput
    election?: ElectionUpdateOneRequiredWithoutResultsNestedInput
  }

  export type VotingResultUncheckedUpdateWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultUncheckedUpdateManyWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    candidateId?: NullableStringFieldUpdateOperationsInput | string | null
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type TransmissionReportUpdateWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    election?: ElectionUpdateOneRequiredWithoutTransmissionsNestedInput
    candidateVotes?: CandidateVoteUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportUncheckedUpdateWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
    candidateVotes?: CandidateVoteUncheckedUpdateManyWithoutTransmissionNestedInput
  }

  export type TransmissionReportUncheckedUpdateManyWithoutVotingMachineInput = {
    id?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVoters?: IntFieldUpdateOperationsInput | number
    blankVotes?: IntFieldUpdateOperationsInput | number
    nullVotes?: IntFieldUpdateOperationsInput | number
    hashSignature?: StringFieldUpdateOperationsInput | string
    status?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingTableCreateManyVotingCenterInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingTableUpdateWithoutVotingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    machine?: VotingMachineUpdateOneWithoutTableNestedInput
  }

  export type VotingTableUncheckedUpdateWithoutVotingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    machine?: VotingMachineUncheckedUpdateOneWithoutTableNestedInput
  }

  export type VotingTableUncheckedUpdateManyWithoutVotingCenterInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingCenterCreateManyMunicipalityInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingCenterUpdateWithoutMunicipalityInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingTables?: VotingTableUpdateManyWithoutVotingCenterNestedInput
  }

  export type VotingCenterUncheckedUpdateWithoutMunicipalityInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingTables?: VotingTableUncheckedUpdateManyWithoutVotingCenterNestedInput
  }

  export type VotingCenterUncheckedUpdateManyWithoutMunicipalityInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type VotingMunicipalityCreateManyVotingStateInput = {
    id?: string
    description: string
    createdAt?: Date | string
  }

  export type VotingMunicipalityUpdateWithoutVotingStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenters?: VotingCenterUpdateManyWithoutMunicipalityNestedInput
  }

  export type VotingMunicipalityUncheckedUpdateWithoutVotingStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    votingCenters?: VotingCenterUncheckedUpdateManyWithoutMunicipalityNestedInput
  }

  export type VotingMunicipalityUncheckedUpdateManyWithoutVotingStateInput = {
    id?: StringFieldUpdateOperationsInput | string
    description?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CandidateVoteCreateManyTransmissionInput = {
    id?: string
    votes: number
    candidateId: string
  }

  export type CandidateVoteUpdateWithoutTransmissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    candidate?: CandidateUpdateOneRequiredWithoutCandidateVotesNestedInput
  }

  export type CandidateVoteUncheckedUpdateWithoutTransmissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    candidateId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateVoteUncheckedUpdateManyWithoutTransmissionInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    candidateId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultCreateManyCandidateInput = {
    id?: string
    timestamp?: Date | string
    totalVotes: number
    machineId: string
    electionId: string
  }

  export type CandidateVoteCreateManyCandidateInput = {
    id?: string
    votes: number
    transmissionId: string
  }

  export type VotingResultUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    votingMachine?: VotingMachineUpdateOneRequiredWithoutVotingResultsNestedInput
    election?: ElectionUpdateOneRequiredWithoutResultsNestedInput
  }

  export type VotingResultUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type VotingResultUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    totalVotes?: IntFieldUpdateOperationsInput | number
    machineId?: StringFieldUpdateOperationsInput | string
    electionId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateVoteUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmission?: TransmissionReportUpdateOneRequiredWithoutCandidateVotesNestedInput
  }

  export type CandidateVoteUncheckedUpdateWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmissionId?: StringFieldUpdateOperationsInput | string
  }

  export type CandidateVoteUncheckedUpdateManyWithoutCandidateInput = {
    id?: StringFieldUpdateOperationsInput | string
    votes?: IntFieldUpdateOperationsInput | number
    transmissionId?: StringFieldUpdateOperationsInput | string
  }

  export type ElectionUpdateWithoutCandidatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUpdateManyWithoutElectionNestedInput
    transmissions?: TransmissionReportUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateWithoutCandidatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    results?: VotingResultUncheckedUpdateManyWithoutElectionNestedInput
    transmissions?: TransmissionReportUncheckedUpdateManyWithoutElectionNestedInput
  }

  export type ElectionUncheckedUpdateManyWithoutCandidatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    title?: StringFieldUpdateOperationsInput | string
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use ElectionCountOutputTypeDefaultArgs instead
     */
    export type ElectionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ElectionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingMachineCountOutputTypeDefaultArgs instead
     */
    export type VotingMachineCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingMachineCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingCenterCountOutputTypeDefaultArgs instead
     */
    export type VotingCenterCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingCenterCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingMunicipalityCountOutputTypeDefaultArgs instead
     */
    export type VotingMunicipalityCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingMunicipalityCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingStateCountOutputTypeDefaultArgs instead
     */
    export type VotingStateCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingStateCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TransmissionReportCountOutputTypeDefaultArgs instead
     */
    export type TransmissionReportCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TransmissionReportCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CandidateCountOutputTypeDefaultArgs instead
     */
    export type CandidateCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CandidateCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use ElectionDefaultArgs instead
     */
    export type ElectionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = ElectionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingMachineDefaultArgs instead
     */
    export type VotingMachineArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingMachineDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingTableDefaultArgs instead
     */
    export type VotingTableArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingTableDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingCenterDefaultArgs instead
     */
    export type VotingCenterArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingCenterDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingMunicipalityDefaultArgs instead
     */
    export type VotingMunicipalityArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingMunicipalityDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingStateDefaultArgs instead
     */
    export type VotingStateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingStateDefaultArgs<ExtArgs>
    /**
     * @deprecated Use VotingResultDefaultArgs instead
     */
    export type VotingResultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = VotingResultDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TransmissionReportDefaultArgs instead
     */
    export type TransmissionReportArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TransmissionReportDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CandidateVoteDefaultArgs instead
     */
    export type CandidateVoteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CandidateVoteDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CandidateDefaultArgs instead
     */
    export type CandidateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CandidateDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}