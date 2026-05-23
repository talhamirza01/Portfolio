export default function LoadingScreen() {
  return (
    <div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#0a0a0f]"
      role="status"
      aria-label="Loading"
    >
      <div className="relative w-20 h-20 animate-spin">
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-indigo-500 border-r-cyan-500" />
        <div className="absolute inset-2 rounded-full border-2 border-transparent border-b-pink-500 border-l-indigo-500" />
      </div>
      <p className="mt-6 font-display text-lg gradient-text font-semibold">Muhammad Talha</p>
      <p className="mt-2 text-sm text-slate-500">Loading portfolio...</p>
    </div>
  );
}
