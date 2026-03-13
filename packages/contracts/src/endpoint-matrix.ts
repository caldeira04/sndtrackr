export type EndpointMapping = {
  legacy: string;
  route: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  notes?: string;
};

export const endpointMatrix: EndpointMapping[] = [
  {
    legacy: "app/actions/auth.ts",
    route: "/api/auth/register",
    method: "POST",
    notes: "Create account and session cookie",
  },
  {
    legacy: "app/actions/auth.ts",
    route: "/api/auth/login",
    method: "POST",
    notes: "Authenticate and set session cookie",
  },
  {
    legacy: "app/actions/auth.ts",
    route: "/api/auth/logout",
    method: "POST",
  },
  {
    legacy: "app/actions/auth.ts",
    route: "/api/auth/password-reset/request",
    method: "POST",
  },
  {
    legacy: "app/actions/auth.ts",
    route: "/api/auth/password-reset/confirm",
    method: "POST",
  },
  {
    legacy: "app/actions/session.ts",
    route: "/api/session/current",
    method: "GET",
  },
  {
    legacy: "app/actions/users.ts",
    route: "/api/users/:username",
    method: "GET",
  },
  {
    legacy: "app/actions/users.ts",
    route: "/api/users/:username",
    method: "PATCH",
    notes: "Profile updates",
  },
  {
    legacy: "app/actions/users.ts",
    route: "/api/users",
    method: "GET",
    notes: "Admin list/filter users",
  },
  {
    legacy: "app/actions/review.ts",
    route: "/api/reviews",
    method: "POST",
  },
  {
    legacy: "app/actions/review.ts",
    route: "/api/reviews/:reviewId",
    method: "DELETE",
  },
  {
    legacy: "app/actions/feed.ts",
    route: "/api/feed",
    method: "GET",
  },
  {
    legacy: "app/actions/follow.ts",
    route: "/api/follows",
    method: "POST",
  },
  {
    legacy: "app/actions/follow.ts",
    route: "/api/follows/:targetUserId",
    method: "DELETE",
  },
  {
    legacy: "app/actions/notifications.ts",
    route: "/api/notifications",
    method: "GET",
  },
  {
    legacy: "app/actions/notifications.ts",
    route: "/api/notifications/:notificationId/seen",
    method: "PATCH",
  },
  {
    legacy: "app/api/spotify/search/route.ts",
    route: "/api/spotify/search",
    method: "GET",
  },
  {
    legacy: "app/api/image-proxy/route.ts",
    route: "/api/image-proxy",
    method: "GET",
  },
];
