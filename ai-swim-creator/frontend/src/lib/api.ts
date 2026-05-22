const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface RequestOptions {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
}

async function fetchAPI<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ detail: "Request failed" }));
    throw new Error(error.detail || `HTTP ${res.status}`);
  }

  return res.json();
}

export interface User {
  id: string;
  email: string;
  username: string;
}

export interface Training {
  id: string;
  distance: number;
  pace: string;
  heart_rate: number;
  swim_type: string;
  fatigue_score: number;
  notes: string;
  created_at: string;
}

export interface Content {
  id: string;
  training_id: string;
  hook: string;
  caption: string;
  script: string;
  hashtags: string[];
  cta: string;
  platform: string;
  status: string;
  created_at: string;
}

export interface AnalyticsData {
  date: string;
  engagement: number;
  reach: number;
  saves: number;
  shares: number;
}

export interface InstagramAccountData {
  id: number;
  username: string;
  is_connected: boolean;
  connected_at: string;
  followers_count: number;
  media_count: number;
}

export interface Narrative {
  category: string;
  emotional_state: string;
  suggested_hooks: string[];
  suggested_themes: string[];
  persona: string;
  tone: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

export const api = {
  login: (email: string, password: string) =>
    fetchAPI<{ access_token: string; refresh_token: string | null; user: User }>("/auth/login", {
      method: "POST",
      body: { email, password },
    }),

  register: (email: string, username: string, password: string) =>
    fetchAPI<User>("/auth/register", {
      method: "POST",
      body: { email, username, password },
    }),

  refreshToken: (refreshToken: string) =>
    fetchAPI<{ access_token: string; refresh_token: string | null }>("/auth/refresh", {
      method: "POST",
      body: { refresh_token: refreshToken },
    }),

  getMe: () => fetchAPI<User>("/auth/me"),

  getTrainings: (limit = 20, offset = 0) =>
    fetchAPI<PaginatedResponse<Training>>(`/trainings?limit=${limit}&offset=${offset}`),

  createTraining: (data: Omit<Training, "id" | "created_at">) =>
    fetchAPI<Training>("/trainings", {
      method: "POST",
      body: data,
    }),

  generateContent: (trainingId: string, platform: string) =>
    fetchAPI<Content>("/content/generate", {
      method: "POST",
      body: { training_id: trainingId, platform },
    }),

  getContent: (id?: string, limit = 20, offset = 0) =>
    id
      ? fetchAPI<Content>(`/content/${id}`)
      : fetchAPI<PaginatedResponse<Content>>(`/content?limit=${limit}&offset=${offset}`),

  getAnalytics: () => fetchAPI<AnalyticsData[]>("/analytics"),

  getNarrative: () => fetchAPI<Narrative>("/narrative"),

  publishContent: (id: string) =>
    fetchAPI<Content>(`/content/${id}/publish`, { method: "POST" }),

  // Instagram integration
  getInstagramAuthUrl: () =>
    fetchAPI<{ auth_url: string }>("/instagram/auth-url"),

  connectInstagram: (code: string) =>
    fetchAPI<InstagramAccountData>("/instagram/callback", {
      method: "POST",
      body: { code },
    }),

  getInstagramAccount: () =>
    fetchAPI<InstagramAccountData>("/instagram/account"),

  disconnectInstagram: () =>
    fetchAPI<{ status: string; message: string }>("/instagram/disconnect", {
      method: "DELETE",
    }),

  publishToInstagram: (contentId: number) =>
    fetchAPI<{ post_id: string; permalink: string; status: string }>(
      `/instagram/publish/${contentId}`,
      { method: "POST" }
    ),

  getInstagramInsights: (postId: string) =>
    fetchAPI<{ post_id: string; insights: Record<string, number> }>(
      `/instagram/insights/${postId}`
    ),
};
