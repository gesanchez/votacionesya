import * as dotenv from "dotenv";
dotenv.config();
import { connect } from './config/redis';
import { startTransmissionConsumer } from './workers/transmission.consumer';
import { container } from './container';


async function main() {
  try {
    connect();

    await container.init();
    console.log('Dependency Container initialized.');

    startTransmissionConsumer();
  } catch(error) {
    console.error('Fatal application crash on startup:', error);
    process.exit(1);
  }
}

main();
