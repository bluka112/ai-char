import { resolvers } from "./resolvers";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { ApolloServer } from "@apollo/server";
import { NextRequest } from "next/server";
import { typeDefs } from "./typeDefs";
import { auth } from "@clerk/nextjs/server";

type GraphQLContext = {
  req: NextRequest;
  userId: string | null;
};

const server = new ApolloServer<GraphQLContext>({
  resolvers,
  typeDefs,
});

const handler = startServerAndCreateNextHandler<NextRequest, GraphQLContext>(server, {
  context: async (req) => {
    const { userId } = await auth();
    return { req, userId };
  },
});

export async function GET(req: NextRequest) {
  return handler(req);
}

export async function POST(req: NextRequest) {
  return handler(req);
}
// sul taluud : olon url uusdeg, bi yu ugj yvuulahaa medegu, yu irehiig bas medq, zaaval buh talbariig avdag => shiidsen bh ni
