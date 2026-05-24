import gql from "graphql-tag";

export const ConversationTypeDefs = gql`
  enum ChatType {
    receive
    send
  }

  type Chat {
    id: ID!
    conversationId: String!
    context: String!
    type: ChatType!
    createdAt: Date!
  }
  type Conversation {
    id: ID!
    user: User!
    userId: String!
    character: Character!
    characterId: String!
    chats: [Chat]!
  }
  type Query {
    getConversationByCharacterId(characterId: String!): Conversation!
  }
  type Mutation {
    chatWithCharacter(characterId: String!, context: String!): Chat!
  }
`;
