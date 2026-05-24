import { prisma } from "@/lib/prisma";

export const getOneCharacter = async (_: unknown, { id }: { id: string }) => {
  const whereCharacter = await prisma.character.findUnique({ where: { id } });
  if (!whereCharacter) throw new Error("not found");
  return whereCharacter;
};
