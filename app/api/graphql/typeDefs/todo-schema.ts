import gql from "graphql-tag";

export const todoTypeDefs = gql`
  type Todo {
    id: ID!
    name: String!
    checked: Boolean!
    createAt: Date!
    closeAt: Date
  }

  input TodoUpdateInput {
    name: String!
    checked: Boolean!
  }
  type Mutation {
    addTodo(name: String!): Todo!
    updateTodo(id: ID, input: TodoUpdateInput): Todo!
    delTodo(id: ID): Todo!
  }
  type Query {
    getOneTodo(id: ID): Todo!
    getAllTodos: [Todo!]!
  }
`;
