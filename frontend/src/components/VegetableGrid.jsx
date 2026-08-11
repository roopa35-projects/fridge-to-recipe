import { VEGETABLES } from "../data/vegetables";

export default function VegetableGrid({ selected, onToggle }) {
  return (
    <div className="flex flex-wrap gap-2.5">
      {VEGETABLES.map((v) => {
        const isSelected = selected.includes(v.id);
        return (
          <button
            key={v.id}
            onClick={() => onToggle(v.id)}
            className={`flex items-center gap-2 pl-1.5 pr-4 py-1.5 rounded-full border transition-all active:scale-95 ${
              isSelected
                ? "bg-[var(--color-forest)] border-[var(--color-forest)] text-white shadow-md"
                : "bg-white border-[var(--color-ink)]/10 text-[var(--color-ink)] hover:border-[var(--color-forest)]/40"
            }`}
          >
            <span
              className="flex items-center justify-center w-8 h-8 rounded-full text-lg shrink-0"
              style={{ backgroundColor: isSelected ? "rgba(255,255,255,0.25)" : `${v.color}33` }}
            >
              {v.icon}
            </span>
            <span className="text-sm font-medium whitespace-nowrap">{v.label}</span>
          </button>
        );
      })}
    </div>
  );
}
