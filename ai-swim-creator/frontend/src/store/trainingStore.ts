"use client";

import { create } from "zustand";
import { api, Training } from "@/lib/api";

const mockTrainings: Training[] = [
  {
    id: "1",
    distance: 3200,
    pace: "1:32/100m",
    heart_rate: 155,
    swim_type: "freestyle",
    fatigue_score: 6,
    notes: "Strong interval session. Negative split on the last 800m.",
    created_at: "2026-05-20T08:30:00Z",
  },
  {
    id: "2",
    distance: 2000,
    pace: "1:45/100m",
    heart_rate: 142,
    swim_type: "backstroke",
    fatigue_score: 4,
    notes: "Recovery swim. Focused on technique and rotation.",
    created_at: "2026-05-18T07:00:00Z",
  },
  {
    id: "3",
    distance: 4500,
    pace: "1:28/100m",
    heart_rate: 168,
    swim_type: "IM",
    fatigue_score: 8,
    notes: "Race-pace IM set. Butterfly was rough by the end.",
    created_at: "2026-05-16T06:15:00Z",
  },
  {
    id: "4",
    distance: 5000,
    pace: "1:40/100m",
    heart_rate: 150,
    swim_type: "open_water",
    fatigue_score: 7,
    notes: "Lake swim. Choppy conditions, great mental training.",
    created_at: "2026-05-14T09:00:00Z",
  },
];

interface TrainingState {
  trainings: Training[];
  loading: boolean;
  error: string | null;
  fetchTrainings: () => Promise<void>;
  addTraining: (data: Omit<Training, "id" | "created_at">) => Promise<void>;
}

export const useTrainingStore = create<TrainingState>((set) => ({
  trainings: [],
  loading: false,
  error: null,

  fetchTrainings: async () => {
    set({ loading: true, error: null });
    try {
      const trainings = await api.getTrainings();
      set({ trainings, loading: false });
    } catch {
      set({ trainings: mockTrainings, loading: false });
    }
  },

  addTraining: async (data) => {
    set({ loading: true, error: null });
    try {
      const training = await api.createTraining(data);
      set((state) => ({
        trainings: [training, ...state.trainings],
        loading: false,
      }));
    } catch {
      // Mock fallback
      const mockTraining: Training = {
        ...data,
        id: `mock-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      set((state) => ({
        trainings: [mockTraining, ...state.trainings],
        loading: false,
      }));
    }
  },
}));
