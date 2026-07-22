import type { Product, Step } from "../types";
import { ProductCard } from "./ProductCard";

interface AccordionStepProps {
  step: Step;
  icon: string;
  products: Product[];
  isExpanded: boolean;
  selectedCount: number;
  onToggle: () => void;
  onNext?: () => void;
  nextLabel?: string;
  getQty: (productId: string, variantId?: string) => number;
  getActiveVariant: (productId: string) => string | undefined;
  isSelected: (productId: string) => boolean;
  onQtyChange: (
    productId: string,
    variantId: string | undefined,
    qty: number,
  ) => void;
  onVariantSelect: (productId: string, variantId: string) => void;
}

export function AccordionStep({
  step,
  icon,
  products,
  isExpanded,
  selectedCount,
  onToggle,
  onNext,
  nextLabel,
  getQty,
  getActiveVariant,
  isSelected,
  onQtyChange,
  onVariantSelect,
}: AccordionStepProps) {
  return (
    <div
      className={`${
        isExpanded
          ? "bg-[#edf4ff] md:rounded-[10px] px-4 pb-4 pt-3.75 md:p-3 md:px-3 lg:p-5 md:mb-3"
          : ""
      }`}>
      {/* Row 1: STEP X OF 4 */}
      <p className="text-[12px] font-medium tracking-widest text-[#484848] uppercase pt-1.25 pb-1 px-4 md:px-0">
        Step {step.stepNumber} of 4
      </p>

      {/* Divider under STEP label */}
      <hr
        className={`border-0 h-[0.5px] bg-[#1F1F1F] ${
          isExpanded ? "-mx-3 lg:-mx-5" : "w-full"
        }`}
      />

      {/* Row 2: icon + title + N selected + chevron */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-3 py-5 cursor-pointer px-4 md:px-0">
        <div className="flex items-center gap-3">
          <img src={icon} alt="" className="w-6 h-6 shrink-0" />
          <h2 className="text-[18px] md:text-[22px] font-semibold text-[#0B0D10] leading-tight">
            {step.title}
          </h2>
        </div>

        <span className="text-[#4E2FD2] text-[14px] font-semibold flex items-center gap-1 shrink-0">
          {selectedCount > 0 && <span>{selectedCount} selected</span>}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className={`w-4 h-4 transition-transform duration-200 ${
              isExpanded ? "rotate-180" : ""
            }`}>
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </span>
      </button>

      {/* Expanded content */}
      {isExpanded && (
        <>
          {/* ── Tablet: horizontal row, auto-fit columns ─────────────── */}
          <div
            className="hidden md:grid lg:hidden gap-2 mt-4 items-stretch justify-start"
            style={{
              gridTemplateColumns: `repeat(${Math.min(products.length, 5)}, minmax(160px, ${products.length === 1 ? "250px" : "1fr"}))`,
            }}>
            {products.map((product) => {
              const activeVariantId = getActiveVariant(product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  activeVariantId={activeVariantId}
                  qty={getQty(product.id, activeVariantId)}
                  selected={isSelected(product.id)}
                  onQtyChange={(qty) =>
                    onQtyChange(product.id, activeVariantId, qty)
                  }
                  onVariantSelect={(variantId) =>
                    onVariantSelect(product.id, variantId)
                  }
                />
              );
            })}
          </div>

          {/* ── Mobile: 1 card per row ── */}
          <div className="flex flex-col gap-3 mt-4 md:hidden">
            {products.map((product) => {
              const activeVariantId = getActiveVariant(product.id);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  activeVariantId={activeVariantId}
                  qty={getQty(product.id, activeVariantId)}
                  selected={isSelected(product.id)}
                  onQtyChange={(qty) =>
                    onQtyChange(product.id, activeVariantId, qty)
                  }
                  onVariantSelect={(variantId) =>
                    onVariantSelect(product.id, variantId)
                  }
                />
              );
            })}
          </div>

          {/* ── Desktop: 2-col grid ───────────────────────── */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-3 mt-4 items-stretch">
            {products.map((product, index) => {
              const activeVariantId = getActiveVariant(product.id);
              const isLastOdd =
                products.length % 2 !== 0 && index === products.length - 1;
              return (
                <div
                  key={product.id}
                  className={
                    isLastOdd ? "col-span-2 flex justify-center" : "h-full"
                  }>
                  <div className={isLastOdd ? "w-1/2" : "w-full h-full"}>
                    <ProductCard
                      product={product}
                      activeVariantId={activeVariantId}
                      qty={getQty(product.id, activeVariantId)}
                      selected={isSelected(product.id)}
                      onQtyChange={(qty) =>
                        onQtyChange(product.id, activeVariantId, qty)
                      }
                      onVariantSelect={(variantId) =>
                        onVariantSelect(product.id, variantId)
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {onNext && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onClick={onNext}
                className="w-full md:w-auto px-6 py-2.5 border border-[#4E2FD2] text-[#4E2FD2] font-semibold text-[15px] md:text-[14px] rounded-[7px] hover:bg-indigo-50 transition-colors cursor-pointer">
                {nextLabel}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
