"use client";

import { useState, FormEvent, useCallback } from "react";
import { useRouter } from "@/lib/navigation";
import { motion } from "framer-motion";
import { CloudArrowUpIcon } from "@heroicons/react/24/outline";
import AppShell from "@/components/AppShell";
import { useTrainingStore } from "@/store/trainingStore";

const swimTypes = [
  { value: "freestyle", label: "Freestyle" },
  { value: "backstroke", label: "Backstroke" },
  { value: "butterfly", label: "Butterfly" },
  { value: "breaststroke", label: "Breaststroke" },
  { value: "open_water", label: "Open Water" },
  { value: "IM", label: "Individual Medley (IM)" },
];

export default function UploadPage() {
  const { addTraining, loading } = useTrainingStore();
  const router = useRouter();
  const [distance, setDistance] = useState("");
  const [pace, setPace] = useState("");
  const [heartRate, setHeartRate] = useState("");
  const [swimType, setSwimType] = useState("freestyle");
  const [fatigueScore, setFatigueScore] = useState(5);
  const [notes, setNotes] = useState("");
  const [videoFile, setVideoFile] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setVideoFile(file.name);
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      await addTraining({
        distance: parseFloat(distance),
        pace: parseFloat(pace),
        heart_rate: parseInt(heartRate),
        swim_type: swimType,
        fatigue_score: fatigueScore,
        notes,
      });
      router.push("/dashboard");
    } catch {
      // handled by store
    }
  };

  return (
    <AppShell>
      <div className="mx-auto max-w-2xl">
        <motion.div initial={{ opacity: 1, y: 0 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white">Upload Training</h1>
          <p className="mt-1 text-sm text-slate-400">Log your swim session for AI content generation</p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="mt-6 space-y-6 rounded-xl border border-slate-700 bg-slate-800 p-6"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="distance" className="mb-1.5 block text-sm font-medium text-slate-300">
                Distance (meters)
              </label>
              <input
                id="distance"
                type="number"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                required
                min={0}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                placeholder="3200"
              />
            </div>

            <div>
              <label htmlFor="pace" className="mb-1.5 block text-sm font-medium text-slate-300">
                Pace (min per 100m, e.g. 1.45)
              </label>
              <input
                id="pace"
                type="number"
                step="0.01"
                value={pace}
                onChange={(e) => setPace(e.target.value)}
                required
                min={0.5}
                max={10}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                placeholder="1.45"
              />
            </div>

            <div>
              <label htmlFor="heartRate" className="mb-1.5 block text-sm font-medium text-slate-300">
                Heart Rate (bpm)
              </label>
              <input
                id="heartRate"
                type="number"
                value={heartRate}
                onChange={(e) => setHeartRate(e.target.value)}
                required
                min={0}
                max={250}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
                placeholder="155"
              />
            </div>

            <div>
              <label htmlFor="swimType" className="mb-1.5 block text-sm font-medium text-slate-300">
                Swim Type
              </label>
              <select
                id="swimType"
                value={swimType}
                onChange={(e) => setSwimType(e.target.value)}
                className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
              >
                {swimTypes.map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="fatigue" className="mb-1.5 block text-sm font-medium text-slate-300">
              Fatigue Score: <span className="text-cyan-400">{fatigueScore}/10</span>
            </label>
            <input
              id="fatigue"
              type="range"
              min={1}
              max={10}
              value={fatigueScore}
              onChange={(e) => setFatigueScore(parseInt(e.target.value))}
              className="w-full accent-cyan-400"
            />
            <div className="flex justify-between text-xs text-slate-500">
              <span>Fresh</span>
              <span>Exhausted</span>
            </div>
          </div>

          <div>
            <label htmlFor="notes" className="mb-1.5 block text-sm font-medium text-slate-300">
              Notes
            </label>
            <textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400"
              placeholder="How did the session feel? Any breakthroughs?"
            />
          </div>

          {/* Video Upload (mock) */}
          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-300">
              Video (optional)
            </label>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => {
                const input = document.createElement("input");
                input.type = "file";
                input.accept = "video/*";
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) setVideoFile(file.name);
                };
                input.click();
              }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 transition-colors ${
                dragOver
                  ? "border-cyan-400 bg-cyan-400/5"
                  : "border-slate-700 hover:border-slate-600"
              }`}
            >
              <CloudArrowUpIcon className="mb-2 h-8 w-8 text-slate-500" />
              {videoFile ? (
                <p className="text-sm text-cyan-400">{videoFile}</p>
              ) : (
                <>
                  <p className="text-sm text-slate-400">Drag & drop your swim video here</p>
                  <p className="mt-1 text-xs text-slate-500">or click to browse</p>
                </>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-3 font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Training"}
          </button>
        </motion.form>
      </div>
    </AppShell>
  );
}
