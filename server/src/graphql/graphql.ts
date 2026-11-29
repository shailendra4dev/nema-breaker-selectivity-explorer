import { ApolloServer } from '@apollo/server';

import { resolvers } from './resolvers.js';
import { typeDefs } from './schema/typeDefs.js';

export const createApolloServer = () => {
  return new ApolloServer({
    typeDefs,
    resolvers,
  });
};