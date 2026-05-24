import { ChatType } from "@/lib/generated/prisma/enums";
import { groq } from "@/lib/groq";
import { prisma } from "@/lib/prisma";

export const getConversationByCharacterId = async (
  _: unknown,
  { characterId }: { characterId: string },
  { userId }: { userId: string | null },
) => {
  if (!userId) throw new Error("you are not authorized");
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) throw new Error("user not found");
  const character = await prisma.character.findUnique({
    where: { id: characterId },
  });
  if (!character) throw new Error("character not found");
  let conversation = await prisma.conversation.findFirst({
    include: {
      chats: {
        orderBy: { createdAt: "asc" },
      },
      character: true,
      user: true,
    },
    where: { userId: userId, characterId: characterId },
  });
  if (!conversation) {
    const aiResponse = await groq.chat.completions.create({
      messages: [{ content: character.personality, role: "user" }],
      model: "llama-3.3-70b-versatile",
    });
    conversation = await prisma.conversation.create({
      include: {
        chats: {
          orderBy: { createdAt: "asc" },
        },
        character: true,
        user: true,
      },
      data: {
        chats: {
          create: {
            context: aiResponse.choices[0]?.message?.content || "",
            type: ChatType.send,
          },
        },
        character: {
          connect: {
            id: characterId,
          },
        },
        user: {
          connect: {
            id: userId,
          },
        },
      },
    });
  }
  return conversation;
};
