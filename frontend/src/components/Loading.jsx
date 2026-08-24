function Loading() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950">
      {/* Background glow */}
      <div className="absolute h-72 w-72 rounded-full bg-blue-600/20 blur-3xl animate-pulse" />

      {/* Loader */}
      <div className="relative flex flex-col items-center">
        {/* Animated ring */}
        <div className="relative flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-blue-500/20" />

          <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-blue-500 border-r-blue-400" />

          <div className="absolute inset-2 animate-[spin_2s_linear_infinite_reverse] rounded-full border border-white/10" />

          {/* Logo */}
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 shadow-xl shadow-blue-500/20 backdrop-blur-xl">
            <span className="text-lg font-black tracking-tight">
              <span className="text-blue-500">C</span>
              <span className="text-white">G</span>
            </span>
          </div>
        </div>

        {/* Text */}
        <div className="mt-6 text-center">
          <h2 className="text-xl font-extrabold tracking-tight">
            <span className="text-blue-500">CARD.</span>
            <span className="text-white">GEN</span>
          </h2>

          <div className="mt-2 flex items-center justify-center gap-1.5">
            <span className="text-sm text-slate-400">
              Loading
            </span>

            <span className="flex gap-1">
              <span className="h-1 w-1 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.3s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-blue-500 [animation-delay:-0.15s]" />
              <span className="h-1 w-1 animate-bounce rounded-full bg-blue-500" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Loading;