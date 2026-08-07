import { FastifyInstance } from "fastify";
import { container } from "../../container";

export async function voteRoutes(fastify: FastifyInstance) {
  // Pull the fully built controller directly from the container
  const controller = container.voteController;

  // Bind the controller method contexts so "this" remains pointing to the controller class
  fastify.post("/", controller.process.bind(controller));
}

export async function serverRoutes(fastify: FastifyInstance) {
  fastify.get("/health", async (_request, reply) => {
    return reply.send({ status: "ok" });
  });
}
