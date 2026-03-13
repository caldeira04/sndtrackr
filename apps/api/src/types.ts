import type { AuthSession } from "@sndtrackr/contracts";

export type ApiContextState = {
  requestId: string;
  session: AuthSession | null;
};
