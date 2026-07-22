import { sqs, verifyConnection } from "../config/sqs";
import {
  ReceiveMessageCommand,
  DeleteMessageCommand,
} from "@aws-sdk/client-sqs";
import { container } from "../container";

export async function startTransmissionConsumer() {
  const QUEUE_URL = process.env.QUEUE_URL || "";
  const logger = container.logger;
  await verifyConnection();
  logger.debug("SQS Consumer started, polling for messages...");
  while (true) {
    const response = await sqs.send(
      new ReceiveMessageCommand({
        QueueUrl: QUEUE_URL,
        MaxNumberOfMessages: 10,
        WaitTimeSeconds: 20,
      }),
    );

    if (!response.Messages) continue;

    for (const message of response.Messages) {
      if (!message.Body) continue;
      try {
        // 1. Parse the message event payload
        const payload = JSON.parse(message.Body);

        const ackFunction = async () => {                                                                                                                                                              
          await sqs.send(                                                                                                                                                                              
            new DeleteMessageCommand({                                                                                                                                                                 
              QueueUrl: QUEUE_URL,                                                                                                                                                                     
              ReceiptHandle: message.ReceiptHandle,                                                                                                                                                    
            })                                                                                                                                                                                         
          );                                                                                                                                                                                           
        }; 
        // 2. Fetch the service from the container and execute logic
        // This will automatically run Prisma updates AND clear the Redis cache!
        await container.voteService.processVote(payload, ackFunction);
      } catch (error) {
        logger.error({ error }, "Error processing message");
      }
    }
  }
}
