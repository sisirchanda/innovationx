import type { FastifyInstance } from "fastify";
import prisma from "../lib/prisma";
import { verifyIxToken } from "../lib/ixJwt";

export default async function meRoutes(app: FastifyInstance) {
  app.get(
    "/me",
    {
      preHandler: async (req: any, reply) => {
        const auth = req.headers.authorization;
        if (!auth?.startsWith("Bearer ")) {
          return reply.status(401).send({ error: "Missing token" });
        }

        try {
          req.ixUser = verifyIxToken(auth.slice("Bearer ".length));
        } catch {
          return reply.status(401).send({ error: "Invalid or expired token" });
        }
      },
    },
    async (req: any) => {
      const user = await prisma.user.findUnique({
        where: { id: req.ixUser.userId },
        select: { id: true, email: true, firstName: true, lastName: true, authProvider: true },
      });

      return { user };
    }
  );
}