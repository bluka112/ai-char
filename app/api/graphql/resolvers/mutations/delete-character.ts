import { prisma } from "@/lib/prisma";

export const delCharacter = async (_: unknown, { id }: { id: string }) => {
  const whereCharacter = await prisma.character.findUnique({ where: { id } });
  if (!whereCharacter) throw new Error("not found");

  await prisma.$transaction(async (tx) => {
    const conversations = await tx.conversation.findMany({
      where: { characterId: id },
      select: { id: true },
    });
    const conversationIds = conversations.map((conversation) => conversation.id);

    if (conversationIds.length > 0) {
      await tx.chat.deleteMany({
        where: { conversationId: { in: conversationIds } },
      });
      await tx.conversation.deleteMany({
        where: { id: { in: conversationIds } },
      });
    }

    await tx.character.delete({ where: { id } });
  });

  return whereCharacter;
};
