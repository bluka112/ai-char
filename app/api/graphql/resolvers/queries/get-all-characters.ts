import { prisma } from "@/lib/prisma";

export const getAllCharacters = async () => {
  const all = await prisma.character.findMany({
    orderBy: { createdAt: "desc" },
  });
  return all;
};
