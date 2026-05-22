"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AppShell from "@/components/AppShell";
import NarrativePanel from "@/components/NarrativePanel";
import HookSelector from "@/components/HookSelector";

const narrativeCategories = ["Underdog", "Ultra Mentality", "Rivalry"];

const tones = [
  { value: "raw", label: "Raw & Authentic" },
  { value: "motivational", label: "Motivational" },
  { value: "educational", label: "Educational" },
  { value: "humorous", label: "Humorous" },
  { value: "dramatic", label: "Dramatic" },
];

const personas = [
  { value: "elite", label: "Elite Swimmer" },
  { value: "comeback", label: "Comeback Story" },
  { value: "amateur", label: "Passionate Amateur" },
  { value: "coach", label: "Coach Perspective" },
];

export default function NarrativePage() {
  const [category, setCategory] = useState("Ultra Mentality");
  const [persona, setPersona] = useState("elite");
  const [tone, setTone] = useState("raw");
  const [rival, setRival] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedHook, setSelectedHook] = useState("");

  const narrativeData = {
    Underdog: {
      emotionalState: "Determined & Hungry",
      suggestedThemes: ["Doubt to belief", "Small wins", "Proving them wrong", "Silent grind"],
      suggestedHooks: [
        "Nobody believed I could break 1:20. Here's what happened next.",
        "The coach told me to switch sports. 2 years later...",
        "I was the slowest in my lane. Until today.",
        "They laughed when I signed up for open water. They're not laughing now.",
      ],
    },
    "Ultra Mentality": {
      emotionalState: "Relentless & Focused",
      suggestedThemes: ["Pain tolerance", "5 AM discipline", "Mental fortress", "No shortcuts"],
      suggestedHooks: [
        "When your body says stop, that's when the real training begins.",
        "I don't count the laps. I count the moments I wanted to quit and didn't.",
        "4500m IM set at race pace. Fatigue score: 8/10. I smiled.",
        "The pool is my therapy. The pain is my teacher.",
      ],
    },
    Rivalry: {
      emotionalState: "Competitive & Sharp",
      suggestedThemes: ["Head-to-head", "Lane rivalry", "Chasing times", "Respect the opponent"],
      suggestedHooks: [
        "My rival just posted a 1:28 pace. Time to respond.",
        "We've been racing each other since age 12. This one was personal.",
        "Same lane. Same meet. Only one of us walks away satisfied.",
        "I study my competition the way they study their technique.",
      ],
    },
  };

  const current = narrativeData[category as keyof typeof narrativeData];

  const handleAnalyze = () => {
    setAnalyzing(true);
    setTimeout(() => setAnalyzing(false), 2000);
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-7xl space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white">Narrative Engine</h1>
          <p className="mt-1 text-sm text-slate-400">
            Shape your storytelling identity and generate compelling hooks
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Settings Panel */}
          <div className="space-y-4">
            <motion.div
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <h2 className="mb-4 font-semibold text-white">Narrative Category</h2>
              <div className="space-y-2">
                {narrativeCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategory(cat)}
                    className={`w-full rounded-lg border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                      category === cat
                        ? "border-cyan-400 bg-cyan-400/10 text-white"
                        : "border-slate-700 text-slate-400 hover:border-slate-600 hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="mb-4 font-semibold text-white">Persona</h2>
              <select
                value={persona}
                onChange={(e) => setPersona(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none"
              >
                {personas.map((p) => (
                  <option key={p.value} value={p.value}>
                    {p.label}
                  </option>
                ))}
              </select>
            </motion.div>

            <motion.div
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <h2 className="mb-4 font-semibold text-white">Tone</h2>
              <div className="space-y-2">
                {tones.map((t) => (
                  <button
                    key={t.value}
                    onClick={() => setTone(t.value)}
                    className={`w-full rounded-lg border px-4 py-2 text-left text-sm transition-colors ${
                      tone === t.value
                        ? "border-cyan-400 bg-cyan-400/10 text-white"
                        : "border-slate-700 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </motion.div>

            {category === "Rivalry" && (
              <motion.div
                className="rounded-xl border border-slate-700 bg-slate-800 p-5"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h2 className="mb-4 font-semibold text-white">Rivalry Settings</h2>
                <label className="mb-1.5 block text-sm text-slate-400">Rival Name / Handle</label>
                <input
                  type="text"
                  value={rival}
                  onChange={(e) => setRival(e.target.value)}
                  placeholder="@swimrival"
                  className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </motion.div>
            )}

            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {analyzing ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Analyzing Training...
                </span>
              ) : (
                "Analyze Training"
              )}
            </button>
          </div>

          {/* Narrative Panel */}
          <div className="lg:col-span-1">
            <NarrativePanel
              category={category}
              emotionalState={current.emotionalState}
              suggestedThemes={current.suggestedThemes}
              suggestedHooks={current.suggestedHooks}
            />
          </div>

          {/* Hook Selector */}
          <div>
            <motion.div
              className="rounded-xl border border-slate-700 bg-slate-800 p-5"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="mb-4 font-semibold text-white">Choose Your Hook</h2>
              <HookSelector
                hooks={current.suggestedHooks}
                onSelect={setSelectedHook}
                selected={selectedHook}
              />
              {selectedHook && (
                <div className="mt-4 rounded-lg border border-cyan-400/30 bg-cyan-400/5 p-3">
                  <p className="text-xs text-slate-400">Selected hook:</p>
                  <p className="mt-1 text-sm font-medium text-white">{selectedHook}</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
