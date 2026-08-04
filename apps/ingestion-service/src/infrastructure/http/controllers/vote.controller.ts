import { FastifyRequest, FastifyReply } from "fastify";
import { fastify } from "../../../config/fastify";
import { VoteRepository } from "../../../domain/votes/vote.repository";
import { VotingResultSchema } from "../../../validations/VoteResult";
import { VotingResultEvent } from "@votacionesya/types";

export class VoteController {
  constructor(private voteRepository: VoteRepository) {}

  async process(
    request: FastifyRequest,
    reply: FastifyReply,
  ) {
    const parsed = VotingResultSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({
        error: "Validation failed",
        details: parsed.error.flatten().fieldErrors,
      });
    }

    try {
      const id = await this.voteRepository.processResult(
        parsed.data as VotingResultEvent,
      );
      return reply.status(202).send({ status: "Accepted", id });
    } catch (error: any) {
      if (error.message === "INVALID_MACHINE") {
        return reply
          .status(403)
          .send({ error: "Invalid machine or fingerprint mismatch" });
      }
      if (error.message === "INVALID_CANDIDATES") {
        return reply.status(422).send({
          error: "Unknown candidate IDs in votes",
          unknown: error.unknown,
        });
      }
      if (error.message === "DUPLICATE_SUBMISSION") {
        return reply
          .status(409)
          .send({ error: "This machine has already submitted results" });
      }
      fastify.log.error(error);
      return reply.status(500).send({ error: "Internal server error" });
    }
  }
}
