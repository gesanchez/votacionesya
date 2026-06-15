import {
  SQSClient,
  ReceiveMessageCommand,
  DeleteMessageBatchCommand,
} from "@aws-sdk/client-sqs";
import * as dotenv from "dotenv";
import { PrismaVoteRepository } from "./infrastructure/PrismaVoteRepository";
import { RedisVoteCache } from "./infrastructure/RedisVoteCache";
import { VoteProcessor } from "./application/VoteProcessor";

dotenv.config();

const sqsClient = new SQSClient({
  region: process.env.AWS_REGION || "us-east-1",
  endpoint: process.env.SQS_ENDPOINT || "http://localhost:4566",
  credentials: {
    accessKeyId: "test",
    secretAccessKey: "test",
  },
});

const QUEUE_URL = process.env.QUEUE_URL || "";

// Dependency Injection
const repository = new PrismaVoteRepository();
const cache = new RedisVoteCache(
  process.env.REDIS_URL || "redis://localhost:6379",
);

const onDelete = async (receipts: string[]) => {
  await sqsClient.send(
    new DeleteMessageBatchCommand({
      QueueUrl: QUEUE_URL,
      Entries: receipts.map((r, i) => ({ Id: `r-${i}`, ReceiptHandle: r })),
    }),
  );
};

const processor = new VoteProcessor(repository, cache, onDelete);

async function poll() {
  console.log("Worker Service (Layered) polling SQS...");
  while (true) {
    try {
      const command = new ReceiveMessageCommand({
        QueueUrl: QUEUE_URL,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 20,
      });

      const response = await sqsClient.send(command);

      if (response.Messages) {
        console.log(response);
        await Promise.all(
          response.Messages.map(async (msg) => {
            try {
              const voteData = JSON.parse(msg.Body!);

              // Ejecuta la lógica. El borrado SÓLO debe ocurrir adentro
              // si y solo si la inserción en la BD fue 100% exitosa.
              await processor.process(voteData, msg.ReceiptHandle!);
            } catch (msgError) {
              // 💡 CAMBIO 2: Si la BD falla, capturamos el error AQUÍ.
              // Al NO llamar a onDelete/DeleteMessage, el mensaje se queda en SQS.
              // SQS esperará a que expire el Visibility Timeout y lo pondrá disponible otra vez.
              console.error(
                `❌ Error procesando mensaje individual [${msg.MessageId}]:`,
                msgError,
              );
            }
          }),
        );
      }
    } catch (error) {
      console.error("Worker: Error polling SQS:", error);
      await new Promise((resolve) => setTimeout(resolve, 5000));
    }
  }
}

poll();
