import { prisma } from "@/lib/prisma";

export const updateTodo = async (
  _: unknown,
  { input, id }: { input: { name: string; checked: boolean }; id: string },
) => {
  const whereTodo = prisma.todo.findUnique({ where: { id } });
  if (!whereTodo) throw new Error("not found");
  const updateTodo = prisma.todo.update({
    where: { id },
    data: { name: input.name, checked: input.checked },
  });
  return updateTodo;
};
