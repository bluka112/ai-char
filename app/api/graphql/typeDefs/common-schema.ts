import gql from "graphql-tag";

export const commonTypeDefs = gql`
  scalar Date
  type User {
    id: ID!
    name: String!
    createdAt: Date!
  }
`;
