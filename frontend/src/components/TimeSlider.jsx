const OPTIONS = [10, 15, 20, 30];

export default function TimeSlider({ value, onChange }) {
  return (
    <div className="flex items-center gap-2">
      {OPTIONS.map((t) => (
        <button
          key={t}
          onClick={() => onChange(t)}
          className={`flex-1 rounded-xl py-2 text-sm font-medium border transition-all active:scale-95 ${
            value === t
              ? "bg-[var(--color-mustard)] border-[var(--color-mustard)] text-[var(--color-ink)]"
              : "bg-white border-[var(--color-ink)]/10 text-[var(--color-ink)]/70"
          }`}
        >
          {t} min
        </button>
      ))}
    </div>
  );
}
