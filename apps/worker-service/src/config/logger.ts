import pino from "pino";
import pretty from "pino-pretty";

const isProduction = process.env.NODE_ENV === "production";

const developmentStream = pretty({
  colorize: true,
  ignore: "pid,hostname",
  translateTime: "SYS:standard",
});

export const logger = pino(
  {
    level: process.env.LOG_LEVEL || "info",
  },
  // Production requires raw JSON for fast indexing in CloudWatch/Datadog.
  !isProduction ? developmentStream : undefined,
);
