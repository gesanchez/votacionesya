import * as dotenv from 'dotenv';
import { container } from './container';
import { connect } from './config/redis';
import { initSqs, verifyConnection } from './config/sqs';
import { startHttpServer } from './infrastructure/http/server';
dotenv.config();

async function main() {
  try {
    // 1. Fire up underlying cache layers
    await connect();

    // 2. Verify sqs connection
    initSqs();
    await verifyConnection()

    // 3. Map and instantiate the whole dependency graph 
    await container.init();

    // 4. Launch HTTP Gateway API
    await startHttpServer(3001, container.logger);
    
    container.logger.info('VotacionesYa Application engine successfully loaded.');
  } catch (error) {
    container.logger.error(`Fatal crash detected during application startup sequence: ${error}`);
    process.exit(1);
  }
}

main();