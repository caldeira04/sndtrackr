import { useMemo } from "react";
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

import { createApiClient } from "./lib/api-client";

const queryClient = new QueryClient();

const Dashboard = () => {
  const api = useMemo(() => createApiClient(), []);

  const health = useQuery({
    queryKey: ["health"],
    queryFn: () => api.getHealth(),
    retry: false,
  });

  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">sndtrackr rewrite</p>
        <h1>TanStack Start migration shell</h1>
        <p>
          This UI runs from a Vite single-file build and is served by the Elysia backend
          as the new monorepo baseline.
        </p>
      </section>

      <section className="panel">
        <h2>API Connectivity</h2>
        <p>
          Status: <strong>{health.isPending ? "checking" : "checked"}</strong>
        </p>
        <p>
          Live endpoint: {health.data?.data.status ?? "unavailable"}
          {health.error ? ` (${health.error.message})` : ""}
        </p>
      </section>

      <section className="panel">
        <h2>Endpoint Matrix</h2>
        <ul>
          {api.endpointMatrix.slice(0, 6).map((route) => (
            <li key={`${route.method}-${route.route}`}>
              <code>{route.method}</code> {route.route} - {route.legacy}
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
};

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
    </QueryClientProvider>
  );
};
