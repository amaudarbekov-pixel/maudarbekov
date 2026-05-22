"use client";

import { create } from "zustand";
import { api, Content } from "@/lib/api";

const mockContents: Content[] = [
  {
    id: "c1",
    training_id: "1",
    hook: "They said I couldn't hold a 1:30 pace for 3200m. I did it anyway.",
    caption:
      "3200m freestyle session today and I negative split the last 800m. When your body says stop, your mind says one more lap. This is where champions are built — in the silence of an empty pool at 5 AM.",
    script:
      "Open with underwater shot. Cut to lane view. Show pace clock. Overlay heart rate data. End with celebratory moment.",
    hashtags: ["#SwimLife", "#FreestyleFriday", "#MorningSwim", "#NegativeSplit", "#SwimFast"],
    cta: "Drop your best 100m pace in the comments!",
    platform: "instagram",
    status: "draft",
    created_at: "2026-05-20T10:00:00Z",
  },
  {
    id: "c2",
    training_id: "3",
    hook: "IM sets hit different when butterfly is your weakest stroke",
    caption:
      "4500m IM session. Fatigue score: 8/10. The butterfly nearly broke me but I pushed through every single meter. That's the ultra mentality — you don't stop when it hurts, you stop when you're done.",
    script:
      "Start with butterfly struggle clip. Transition to backstroke recovery. Show the grind. End with post-swim exhaustion.",
    hashtags: ["#IM", "#Butterfly", "#SwimHard", "#UltraMentality", "#NeverQuit"],
    cta: "What's your weakest stroke? Let me know below!",
    platform: "tiktok",
    status: "published",
    created_at: "2026-05-17T12:00:00Z",
  },
  {
    id: "c3",
    training_id: "4",
    hook: "Open water swimming in choppy conditions is pure mental warfare",
    caption:
      "5K lake swim today. The water was choppy, visibility was low, and every stroke was a battle. But that's exactly why I do it. Open water teaches you things the pool never will.",
    script:
      "Drone shot of lake. Cut to swimmer POV. Show wave conditions. Overlay distance tracker. End with sunrise shot.",
    hashtags: ["#OpenWater", "#LakeSwim", "#MentalToughness", "#SwimOutside", "#5KSwim"],
    cta: "Have you tried open water swimming? Share your experience!",
    platform: "youtube",
    status: "draft",
    created_at: "2026-05-15T14:00:00Z",
  },
];

interface ContentState {
  contents: Content[];
  loading: boolean;
  error: string | null;
  fetchContents: () => Promise<void>;
  generateContent: (trainingId: string, platform: string) => Promise<Content>;
}

export const useContentStore = create<ContentState>((set) => ({
  contents: [],
  loading: false,
  error: null,

  fetchContents: async () => {
    set({ loading: true, error: null });
    try {
      const contents = (await api.getContent()) as Content[];
      set({ contents, loading: false });
    } catch {
      set({ contents: mockContents, loading: false });
    }
  },

  generateContent: async (trainingId: string, platform: string) => {
    set({ loading: true, error: null });
    try {
      const content = await api.generateContent(trainingId, platform);
      set((state) => ({
        contents: [content, ...state.contents],
        loading: false,
      }));
      return content;
    } catch {
      // Mock fallback
      const mockContent: Content = {
        id: `mock-${Date.now()}`,
        training_id: trainingId,
        hook: "When amateurs start training next to elites, things get interesting.",
        caption: "Today's session pushed every limit. The pool doesn't care about your background — only your effort matters.",
        script: "Open with underwater shot. Show pace data overlay. Cut to exhaustion moment. End with determination shot.",
        hashtags: ["#SwimLife", "#TrainHard", "#NeverQuit", "#SwimCreator"],
        cta: "What's your training mantra? Drop it below!",
        platform,
        status: "draft",
        created_at: new Date().toISOString(),
      };
      set((state) => ({
        contents: [mockContent, ...state.contents],
        loading: false,
      }));
      return mockContent;
    }
  },
}));
