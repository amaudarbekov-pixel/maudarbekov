"use client";

import { useAuthStore } from "@/store/authStore";
import { useRouter } from "@/lib/navigation";
import { BellIcon, ArrowRightStartOnRectangleIcon } from "@heroicons/react/24/outline";

export default function Navbar() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="flex h-10 items-center justify-between border-b border-slate-700 bg-slate-900/80 px-4 backdrop-blur-sm">
      <div className="lg:hidden" /> {/* Spacer for mobile hamburger */}
      <div className="hidden lg:block">
        <h1 className="text-sm font-medium text-slate-400">
          Welcome back,{" "}
          <span className="text-white">{user?.username || "Swimmer"}</span>
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="relative rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white">
          <BellIcon className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-cyan-400" />
        </button>

        <div className="flex items-center gap-3 border-l border-slate-700 pl-3">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 text-xs font-bold text-white">
            {user?.username?.charAt(0).toUpperCase() || "S"}
          </div>
          <button
            onClick={handleLogout}
            className="rounded-lg p-2 text-slate-400 transition-colors hover:bg-slate-800 hover:text-white"
            title="Logout"
          >
            <ArrowRightStartOnRectangleIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
