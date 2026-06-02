export default function ClassicLoader() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <div className="flex h-40 w-40 animate-spin items-center justify-center rounded-full border-4 border-transparent border-t-[var(--theme-text-secondary)] text-4xl text-blue-400">
        <div className="flex h-28 w-28 animate-spin items-center justify-center rounded-full border-4 border-transparent border-t-[var(--theme-color)] text-2xl text-red-400">
          <div className="flex h-16 w-16 animate-spin items-center justify-center rounded-full border-4 border-transparent border-t-slate-200 text-2xl text-red-400"></div>
        </div>
      </div>
    </div>
  );
}
