import type { Variant } from "../types";

interface VariantSelectorProps {
  variants: Variant[];
  activeVariantId: string;
  onSelect: (variantId: string) => void;
}

export function VariantSelector({
  variants,
  activeVariantId,
  onSelect,
}: VariantSelectorProps) {
  return (
    <div className="flex flex-row flex-wrap gap-1">
      {variants.map((v) => {
        const isActive = v.id === activeVariantId;
        return (
          <button
            key={v.id}
            type="button"
            onClick={() => onSelect(v.id)}
            style={
              isActive
                ? {
                    border: "0.5px solid #0AA288",
                    backgroundColor: "#1DF0BB0A",
                  }
                : { border: "0.5px solid #d1d5db", backgroundColor: "#ffffff" }
            }
            className="flex items-center gap-0.5 px-1.25 md:px-0.75 py-px rounded text-[10px] md:text-[10px] lg:text-[12px] font-medium transition-colors hover:border-indigo-300 cursor-pointer">
            <img
              src={v.swatchImg}
              alt={v.label}
              className="w-5 h-5 md:w-4 md:h-4 lg:w-5 lg:h-5 rounded-sm object-contain"
            />
            <span className={isActive ? "#1F1F1F" : "text-gray-700"}>
              {v.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
