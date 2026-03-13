import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";

export const createDb = (databaseUrl: string) => {
  const client = postgres(databaseUrl, {
    max: 10,
    prepare: false,
  });

  const db = drizzle(client, { schema });

  return {
    db,
    client,
  };
};

export type Database = ReturnType<typeof createDb>["db"];
export * from "./schema";
