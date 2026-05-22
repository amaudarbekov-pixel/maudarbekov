"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInstagramStore } from "@/store/instagramStore";

type OAuthStep = "idle" | "redirecting" | "authorizing" | "success";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export default function InstagramConnect() {
  const { connected, account, loading, connectAccount, disconnectAccount, fetchAccount } =
    useInstagramStore();
  const [oauthStep, setOauthStep] = useState<OAuthStep>("idle");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchAccount();
  }, [fetchAccount]);

  const handleConnect = async () => {
    setShowModal(true);
    setOauthStep("redirecting");

    // Simulate OAuth flow steps
    setTimeout(() => setOauthStep("authorizing"), 1500);
    setTimeout(async () => {
      await connectAccount("mock_auth_code_from_instagram");
      setOauthStep("success");
    }, 3000);
  };

  const handleDisconnect = async () => {
    await disconnectAccount();
  };

  const closeModal = () => {
    setShowModal(false);
    setOauthStep("idle");
  };

  if (connected && account) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-700 bg-slate-800 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
              <InstagramIcon className="h-7 w-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold text-white">@{account.username}</span>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Connected
                </span>
              </div>
              <div className="mt-1 flex gap-4 text-sm text-slate-400">
                <span>{account.followers_count.toLocaleString()} followers</span>
                <span>{account.media_count} posts</span>
              </div>
            </div>
          </div>
          <button
            onClick={handleDisconnect}
            disabled={loading}
            className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 transition-colors hover:bg-red-500/10 disabled:opacity-50"
          >
            {loading ? "Disconnecting..." : "Disconnect"}
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-slate-700 bg-slate-800 p-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-700">
              <InstagramIcon className="h-7 w-7 text-slate-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Instagram</h3>
              <p className="text-sm text-slate-400">Connect your account to publish content directly</p>
            </div>
          </div>
          <button
            onClick={handleConnect}
            disabled={loading}
            className="rounded-lg bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {loading ? "Connecting..." : "Connect Instagram"}
          </button>
        </div>
      </motion.div>

      {/* OAuth Simulation Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/60"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={oauthStep === "success" ? closeModal : undefined}
            />
            <motion.div
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-slate-700 bg-slate-800 p-8"
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#F77737]">
                  <InstagramIcon className="h-8 w-8 text-white" />
                </div>

                <AnimatePresence mode="wait">
                  {oauthStep === "redirecting" && (
                    <motion.div
                      key="redirecting"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h3 className="text-xl font-semibold text-white">Redirecting to Instagram...</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        Please wait while we connect to Instagram
                      </p>
                      <div className="mt-6 flex justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-[#FD1D1D]" />
                      </div>
                    </motion.div>
                  )}

                  {oauthStep === "authorizing" && (
                    <motion.div
                      key="authorizing"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <h3 className="text-xl font-semibold text-white">Authorizing...</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        Granting access to your Instagram account
                      </p>
                      <div className="mt-6 flex justify-center">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-slate-600 border-t-[#833AB4]" />
                      </div>
                    </motion.div>
                  )}

                  {oauthStep === "success" && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <div className="mb-4 flex justify-center">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 300, damping: 15 }}
                          className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20"
                        >
                          <svg className="h-6 w-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                      </div>
                      <h3 className="text-xl font-semibold text-white">Authorization Successful!</h3>
                      <p className="mt-2 text-sm text-slate-400">
                        Your Instagram account has been connected
                      </p>
                      {account && (
                        <div className="mt-4 rounded-lg bg-slate-700/50 px-4 py-3">
                          <p className="font-medium text-white">@{account.username}</p>
                          <p className="text-sm text-slate-400">
                            {account.followers_count.toLocaleString()} followers
                          </p>
                        </div>
                      )}
                      <button
                        onClick={closeModal}
                        className="mt-6 rounded-lg bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] px-6 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
                      >
                        Done
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
