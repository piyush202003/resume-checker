// ─────────────────────────────────────────────────────────────────────────────
// ANALYTICS API — backend by mocks while the backend is offline.
// TO ENABLE THE REAL BACKEND:
//   1. Uncomment each `apiClient.get(...)` line below.
//   2. Delete the mock implementation block underneath.
//   3. Delete the `import` from "@/mock/*".
// ─────────────────────────────────────────────────────────────────────────────

import { mockDelay } from "../mock/_helpers";
import { mockAllVersions, mockHistory, mockInsights } from "../mock/analytics";

// import { apiClient } from "./client";


export const analyticsApi = {
  // insights: () => apiClient.get("/insights").then((r) => r.data),
  insights: async () => {
    await mockDelay();
    return mockInsights;
  },

  // versions: () => apiClient.get("/versions").then((r) => r.data),
  versions: async () => {
    await mockDelay();
    return mockAllVersions;
  },

  // history: () => apiClient.get("/history").then((r) => r.data),
  history: async () => {
    await mockDelay();
    return mockHistory;
  },
};
