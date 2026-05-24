import { prisma } from "@/lib/prisma";

export const getOneTodo = async (_: unknown, { id }: { id: string }) => {
  const whereTodo = await prisma.todo.findUnique({ where: { id } });
  if (!whereTodo) throw new Error("not found");
  return whereTodo;
};
