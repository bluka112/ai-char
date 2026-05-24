import { prisma } from "@/lib/prisma";

export const delTodo = async (_: unknown, { id }: { id: string }) => {
  const whereTodo = await prisma.todo.findUnique({ where: { id } });
  if (!whereTodo) throw new Error("not found");
  await prisma.todo.delete({ where: { id } });
  return whereTodo;
};
