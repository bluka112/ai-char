import { prisma } from "@/lib/prisma";

export const addTodo = async (_: unknown, { name }: { name: string }) => {
  const newTodo = await prisma.todo.create({ data: { name } });
  return newTodo;
};
