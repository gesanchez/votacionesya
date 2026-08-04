import { sqs } from "../../config/sqs";
import { SendMessageBatchCommand } from "@aws-sdk/client-sqs";
import { IMessage, IMessaging } from "@votacionesya/types";

export class AWSMessagingAdapter implements IMessaging {
  async send(messages: IMessage[]): Promise<void> {
    const command = new SendMessageBatchCommand({
      QueueUrl: process.env.QUEUE_URL,
      Entries: messages.map((msg) => ({
        Id: msg.id,
        MessageBody: msg.body,
      })),
    });

    await sqs.send(command);
  }
}
