export default function Loading() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white dark:bg-zinc-950">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-zinc-600 dark:text-zinc-400">Loading...</p>
      </div>
    </div>
  );
}
