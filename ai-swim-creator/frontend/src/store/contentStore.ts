"use client";

import { create } from "zustand";
import { api, Content } from "@/lib/api";

interface ContentState {
  contents: Content[];
  total: number;
  loading: boolean;
  error: string | null;
  fetchContents: () => Promise<void>;
  generateContent: (trainingId: string, platform: string) => Promise<Content>;
}

export const useContentStore = create<ContentState>((set) => ({
  contents: [],
  total: 0,
  loading: false,
  error: null,

  fetchContents: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api.getContent();
      if (data && "items" in (data as any)) {
        set({ contents: (data as any).items, total: (data as any).total, loading: false });
      } else if (Array.isArray(data)) {
        set({ contents: data as Content[], total: (data as Content[]).length, loading: false });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load content";
      set({ error: message, loading: false });
    }
  },

  generateContent: async (trainingId: string, platform: string) => {
    set({ loading: true, error: null });
    try {
      const content = await api.generateContent(trainingId, platform);
      set((state) => ({
        contents: [content, ...state.contents],
        total: state.total + 1,
        loading: false,
      }));
      return content;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to generate content";
      set({ error: message, loading: false });
      throw err;
    }
  },
}));
