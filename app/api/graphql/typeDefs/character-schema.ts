import gql from "graphql-tag";

export const characterTypeDefs = gql`
  type Character {
    id: ID!
    name: String!
    image: String!
    personality: String!
    createdAt: Date!
  }

  input CharacterInput {
    name: String!
    image: String!
    personality: String!
  }

  type Mutation {
    addCharacter(input: CharacterInput!): Character!
    updateCharacter(id: ID!, input: CharacterInput!): Character!
    delCharacter(id: ID!): Character!
  }

  type Query {
    getOneCharacter(id: ID!): Character!
    getAllCharacters: [Character!]!
  }
`;
