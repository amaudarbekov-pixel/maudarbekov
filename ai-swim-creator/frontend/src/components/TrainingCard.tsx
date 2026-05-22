"use client";

import { motion } from "framer-motion";
import { Training } from "@/lib/api";

interface TrainingCardProps {
  training: Training;
  onGenerate?: (id: string) => void;
}

const swimTypeColors: Record<string, string> = {
  freestyle: "bg-blue-500/20 text-blue-400",
  backstroke: "bg-purple-500/20 text-purple-400",
  butterfly: "bg-amber-500/20 text-amber-400",
  breaststroke: "bg-green-500/20 text-green-400",
  open_water: "bg-cyan-500/20 text-cyan-400",
  IM: "bg-rose-500/20 text-rose-400",
};

export default function TrainingCard({ training, onGenerate }: TrainingCardProps) {
  const fatigueColor =
    training.fatigue_score <= 3
      ? "text-emerald-400"
      : training.fatigue_score <= 6
        ? "text-amber-400"
        : "text-red-400";

  return (
    <motion.div
      className="rounded-lg border border-slate-700 bg-slate-800 p-3 transition-colors hover:border-slate-600"
      whileHover={{ y: -1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-1.5">
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                swimTypeColors[training.swim_type] || "bg-slate-600 text-slate-300"
              }`}
            >
              {training.swim_type.replace("_", " ")}
            </span>
            <span className="text-[10px] text-slate-500">
              {new Date(training.created_at).toLocaleDateString()}
            </span>
          </div>
          <h3 className="mt-1 text-sm font-semibold text-white">{training.distance}m</h3>
        </div>
        <div className="text-right">
          <p className={`text-sm font-bold ${fatigueColor}`}>{training.fatigue_score}/10</p>
          <p className="text-[10px] text-slate-500">fatigue</p>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <div>
          <p className="text-[10px] text-slate-500">Pace</p>
          <p className="text-xs font-medium text-slate-200">{training.pace}/100m</p>
        </div>
        <div>
          <p className="text-[10px] text-slate-500">Heart Rate</p>
          <p className="text-xs font-medium text-slate-200">{training.heart_rate} bpm</p>
        </div>
      </div>

      {training.notes && (
        <p className="mt-2 line-clamp-1 text-xs text-slate-400">{training.notes}</p>
      )}

      {onGenerate && (
        <button
          onClick={() => onGenerate(training.id)}
          className="mt-2 w-full rounded-md bg-gradient-to-r from-blue-500 to-cyan-400 px-3 py-1.5 text-xs font-medium text-white transition-opacity hover:opacity-90"
        >
          Generate Content
        </button>
      )}
    </motion.div>
  );
}
