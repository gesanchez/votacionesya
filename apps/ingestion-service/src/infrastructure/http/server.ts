import { fastify} from '../../config/fastify';
import { voteRoutes, serverRoutes } from './routes';
import { ILogger } from '@votacionesya/types';

export async function startHttpServer(port: number, logger: ILogger) {
  // Register domain routing pathways
  await fastify.register(voteRoutes, { prefix: '/vote' });
  await fastify.register(serverRoutes);


  await fastify.listen({ port, host: '0.0.0.0' });
  logger.info(`HTTP Server successfully online on port ${port}`);
}