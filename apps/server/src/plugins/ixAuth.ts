import type { FastifyPluginAsync } from "fastify";
import { verifyIxToken } from "../lib/ixJwt";

declare module "fastify" {
  interface FastifyRequest {
    ixUser?: { userId: string; email: string };
  }
}

const ixAuth: FastifyPluginAsync = async (app) => {
  app.decorate("requireAuth", async (req: any, reply: any) => {
    const auth = req.headers.authorization;

    if (!auth || !auth.startsWith("Bearer ")) {
      return reply.status(401).send({ error: "Missing token" });
    }

    const token = auth.slice("Bearer ".length);

    try {
      const payload = verifyIxToken(token);
      req.ixUser = payload; // ✅ must be set
    } catch {
      return reply.status(401).send({ error: "Invalid or expired token" });
    }
  });
};

export default ixAuth;