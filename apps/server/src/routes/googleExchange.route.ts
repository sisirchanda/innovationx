import type { FastifyInstance } from "fastify";
import prisma from "../lib/prisma";
import { signIxToken } from "../lib/ixJwt";

export default async function googleExchange(app: FastifyInstance) {
  app.post("/auth/google/exchange", async (req: any, reply) => {
    // ✅ For now we trust the email coming from frontend (dev shortcut)
    // Later we’ll re-enable Supabase JWT verification properly.
    const { email, firstName, lastName } = req.body ?? {};
    if (!email) return reply.status(400).send({ error: "Missing email" });

    const user = await prisma.user.upsert({
      where: { email },
      update: {
        authProvider: "google",
        firstName: firstName || "Google",
        lastName: lastName || "User",
      },
      create: {
        email,
        firstName: firstName || "Google",
        lastName: lastName || "User",
        authProvider: "google",
        passwordHash: null,
      },
      select: { id: true, email: true, firstName: true, lastName: true, authProvider: true },
    });

    const token = signIxToken({ userId: user.id, email: user.email });
    return { token, user };
  });
}