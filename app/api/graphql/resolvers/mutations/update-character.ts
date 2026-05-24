import { prisma } from "@/lib/prisma";

type CharacterInput = {
  name: string;
  image: string;
  personality: string;
};

export const updateCharacter = async (
  _: unknown,
  { id, input }: { id: string; input: CharacterInput },
) => {
  const whereCharacter = await prisma.character.findUnique({ where: { id } });
  if (!whereCharacter) throw new Error("not found");

  const updatedCharacter = await prisma.character.update({
    where: { id },
    data: {
      name: input.name,
      image: input.image,
      personality: input.personality,
    },
  });
  return updatedCharacter;
};
