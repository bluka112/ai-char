import { prisma } from "@/lib/prisma";

export async function getCharacters() {
  return prisma.character.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      _count: {
        select: { conversations: true },
      },
    },
  });
}

export type CharacterWithConversationCount = Awaited<
  ReturnType<typeof getCharacters>
>[number];
