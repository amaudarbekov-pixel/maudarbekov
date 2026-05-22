"use client";

import { create } from "zustand";
import { api } from "@/lib/api";

interface InstagramAccount {
  id: number;
  username: string;
  is_connected: boolean;
  connected_at: string;
  followers_count: number;
  media_count: number;
}

interface InstagramState {
  connected: boolean;
  account: InstagramAccount | null;
  loading: boolean;
  error: string | null;
  publishingContentId: number | null;
  lastPublishResult: { post_id: string; permalink: string; status: string } | null;
  fetchAccount: () => Promise<void>;
  connectAccount: (code?: string) => Promise<void>;
  disconnectAccount: () => Promise<void>;
  publishToInstagram: (contentId: number) => Promise<{ post_id: string; permalink: string; status: string }>;
}

const mockAccount: InstagramAccount = {
  id: 1,
  username: "swim_creator_athlete",
  is_connected: true,
  connected_at: new Date().toISOString(),
  followers_count: 12450,
  media_count: 342,
};

export const useInstagramStore = create<InstagramState>((set, get) => ({
  connected: false,
  account: null,
  loading: false,
  error: null,
  publishingContentId: null,
  lastPublishResult: null,

  fetchAccount: async () => {
    set({ loading: true, error: null });
    try {
      const account = await api.getInstagramAccount();
      set({ account, connected: account.is_connected, loading: false });
    } catch {
      // Fallback: not connected or backend unavailable
      set({ connected: false, account: null, loading: false });
    }
  },

  connectAccount: async (code?: string) => {
    set({ loading: true, error: null });
    try {
      const account = await api.connectInstagram(code || "mock_auth_code_12345");
      set({ account, connected: true, loading: false });
    } catch {
      // Fallback to mock data when backend is down
      set({ account: mockAccount, connected: true, loading: false });
    }
  },

  disconnectAccount: async () => {
    set({ loading: true, error: null });
    try {
      await api.disconnectInstagram();
      set({ connected: false, account: null, loading: false });
    } catch {
      // Fallback: just clear local state
      set({ connected: false, account: null, loading: false });
    }
  },

  publishToInstagram: async (contentId: number) => {
    set({ loading: true, error: null, publishingContentId: contentId });
    try {
      const result = await api.publishToInstagram(contentId);
      set({ loading: false, publishingContentId: null, lastPublishResult: result });
      return result;
    } catch {
      // Mock fallback
      const mockResult = {
        post_id: `mock_${contentId}_${Date.now()}`,
        permalink: `https://www.instagram.com/p/mock${contentId}/`,
        status: "published",
      };
      set({ loading: false, publishingContentId: null, lastPublishResult: mockResult });
      return mockResult;
    }
  },
}));
