import { prisma } from "@/lib/prisma";

type CharacterInput = {
  name: string;
  image: string;
  personality: string;
};

export const addCharacter = async (
  _: unknown,
  { input }: { input: CharacterInput },
) => {
  const newCharacter = await prisma.character.create({
    data: {
      name: input.name,
      image: input.image,
      personality: input.personality,
    },
  });
  return newCharacter;
};
