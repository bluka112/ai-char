import { ChatType } from "@/lib/generated/prisma/enums";
import { groq } from "@/lib/groq";
import { prisma } from "@/lib/prisma";
import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";

export const chatWithCharacter = async (
  _: unknown,
  { characterId, context }: { characterId: string; context: string },
  { userId }: { userId: string | null },
) => {
  if (!userId) throw new Error("you are not authorized");

  const character = await prisma.character.findUnique({
    where: { id: characterId },
  });
  if (!character) throw new Error("character not found");

  const conversation = await prisma.conversation.findUnique({
    where: {
      userId_characterId: {
        userId,
        characterId,
      },
    },
    include: {
      chats: {
        orderBy: { createdAt: "asc" },
      },
    },
  });
  if (!conversation) throw new Error("conversation not found");

  await prisma.chat.create({
    data: {
      conversationId: conversation.id,
      context,
      type: ChatType.receive,
    },
  });

  const messages: ChatCompletionMessageParam[] = [
    { role: "system", content: character.personality },
    ...conversation.chats.map(
      (chat): ChatCompletionMessageParam => ({
        role: chat.type === ChatType.receive ? "user" : "assistant",
        content: chat.context,
      }),
    ),
    { role: "user", content: context },
  ];

  const aiResponse = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages,
  });

  const reply = await prisma.chat.create({
    data: {
      conversationId: conversation.id,
      context: aiResponse.choices[0]?.message?.content || "",
      type: ChatType.send,
    },
  });

  return reply;
};
