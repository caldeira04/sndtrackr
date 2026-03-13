import { Elysia } from "elysia";

const generateRequestId = () => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }

  return `req_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
};

export const requestIdPlugin = new Elysia({ name: "request-id" }).derive(() => {
  const requestId = generateRequestId();

  return {
    requestId,
  };
});
