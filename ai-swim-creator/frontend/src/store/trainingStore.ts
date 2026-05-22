"use client";

import { create } from "zustand";
import { api, Training } from "@/lib/api";

interface TrainingState {
  trainings: Training[];
  total: number;
  loading: boolean;
  error: string | null;
  fetchTrainings: () => Promise<void>;
  addTraining: (data: Omit<Training, "id" | "created_at">) => Promise<void>;
}

export const useTrainingStore = create<TrainingState>((set) => ({
  trainings: [],
  total: 0,
  loading: false,
  error: null,

  fetchTrainings: async () => {
    set({ loading: true, error: null });
    try {
      const data = await api.getTrainings();
      // Backend returns {items, total, limit, offset}
      if (data && "items" in data) {
        set({ trainings: (data as any).items, total: (data as any).total, loading: false });
      } else if (Array.isArray(data)) {
        set({ trainings: data as Training[], total: (data as Training[]).length, loading: false });
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to load trainings";
      set({ error: message, loading: false });
    }
  },

  addTraining: async (data) => {
    set({ loading: true, error: null });
    try {
      const training = await api.createTraining(data);
      set((state) => ({
        trainings: [training, ...state.trainings],
        total: state.total + 1,
        loading: false,
      }));
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to create training";
      set({ error: message, loading: false });
      throw err;
    }
  },
}));
