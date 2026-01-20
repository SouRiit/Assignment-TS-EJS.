import { gql } from "apollo-server-express";

export const typeDefs = gql`
  type Product {
    id: ID!
    name: String!
    price: Int!
    category: String!
    stock: Int!
  }

  type Query {
    products: [Product!]!
  }
`;
