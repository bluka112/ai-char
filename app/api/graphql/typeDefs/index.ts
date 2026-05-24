import { mergeTypeDefs } from "@graphql-tools/merge";
import { characterTypeDefs } from "./character-schema";
import { commonTypeDefs } from "./common-schema";
import { todoTypeDefs } from "./todo-schema";
import { ConversationTypeDefs } from "./conversation-schema";

export const typeDefs = mergeTypeDefs([
  commonTypeDefs,
  todoTypeDefs,
  characterTypeDefs,
  ConversationTypeDefs,
]);
