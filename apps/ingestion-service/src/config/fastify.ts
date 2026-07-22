import Fastify from 'fastify';

const fastify = Fastify({
  logger: true,
  ajv: {
    customOptions: {
      allErrors: true,
      removeAdditional: true,
    },
  },
});

export { fastify };
