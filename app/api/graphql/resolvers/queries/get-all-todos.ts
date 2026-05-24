import { prisma } from "@/lib/prisma";

export const getAllTodos = async () => {
  const all = await prisma.todo.findMany();
  return all;
};
