export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
      <div className="relative flex items-center justify-center">
        <div className="absolute w-16 h-16 border-4 border-indigo-500/20 rounded-full animate-ping" />
        <div className="w-16 h-16 border-4 border-slate-700 border-t-indigo-500 rounded-full animate-spin" />
      </div>
      <h2 className="mt-6 text-lg font-medium text-slate-300 tracking-widest uppercase animate-pulse">
        Loading...
      </h2>
    </div>
  );
}