"use client";

import { motion } from "framer-motion";

interface NarrativePanelProps {
  category: string;
  emotionalState: string;
  suggestedThemes: string[];
  suggestedHooks: string[];
}

const categoryStyles: Record<string, { gradient: string; icon: string }> = {
  Underdog: { gradient: "from-amber-500 to-orange-600", icon: "🔥" },
  "Ultra Mentality": { gradient: "from-blue-600 to-indigo-700", icon: "🧠" },
  Rivalry: { gradient: "from-red-500 to-rose-600", icon: "⚔️" },
};

export default function NarrativePanel({
  category,
  emotionalState,
  suggestedThemes,
  suggestedHooks,
}: NarrativePanelProps) {
  const style = categoryStyles[category] || {
    gradient: "from-slate-500 to-slate-600",
    icon: "📖",
  };

  return (
    <div className="space-y-4">
      <motion.div
        className={`rounded-xl bg-gradient-to-r ${style.gradient} p-5`}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-3">
          <span className="text-3xl">{style.icon}</span>
          <div>
            <h3 className="text-lg font-bold text-white">{category}</h3>
            <p className="text-sm text-white/80">Current narrative category</p>
          </div>
        </div>
      </motion.div>

      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <h4 className="text-sm font-medium text-slate-400">Emotional State</h4>
        <p className="mt-1 text-lg font-semibold text-white">{emotionalState}</p>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <h4 className="mb-3 text-sm font-medium text-slate-400">Suggested Themes</h4>
        <div className="flex flex-wrap gap-2">
          {suggestedThemes.map((theme) => (
            <span
              key={theme}
              className="rounded-full bg-blue-500/10 px-3 py-1 text-sm text-blue-400"
            >
              {theme}
            </span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-700 bg-slate-800 p-5">
        <h4 className="mb-3 text-sm font-medium text-slate-400">Suggested Hooks</h4>
        <ul className="space-y-2">
          {suggestedHooks.map((hook, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
              <span className="mt-0.5 text-cyan-400">-</span>
              {hook}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
