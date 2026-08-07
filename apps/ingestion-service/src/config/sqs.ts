import { SQSClient, ListQueuesCommand } from "@aws-sdk/client-sqs";

export let sqs: SQSClient;                                                                                                                                                                         
                                                                                                                                                                                                       
export function initSqs() {                                                                                                                                                                        
  sqs = new SQSClient({                                                                                                                                                                            
    region: process.env.AWS_REGION,                                                                                                                                                                
    endpoint: process.env.SQS_ENDPOINT || "http://localhost:4566",                                                                                                                                 
    credentials: { accessKeyId: "test", secretAccessKey: "test" },                                                                                                                                 
  });                                                                                                                                                                                              
}  

export async function verifyConnection() {
  try {
    if (sqs) {
      const data = await sqs.send(new ListQueuesCommand({}));
      console.log(
        "Successfully connected to AWS SQS! Available queues:",
        data.QueueUrls,
      );
    }
  } catch (err) {
    console.error(
      "Connection failed. Check your network or AWS credentials:",
      err,
    );
  }
}
