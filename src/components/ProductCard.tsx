import type { Product } from "../types";
import { QuantityStepper } from "./QuantityStepper";
import { VariantSelector } from "./VariantSelector";

interface ProductCardProps {
  product: Product;
  activeVariantId?: string;
  qty: number;
  selected: boolean;
  onQtyChange: (qty: number) => void;
  onVariantSelect: (variantId: string) => void;
}

export function ProductCard({
  product,
  activeVariantId,
  qty,
  selected,
  onQtyChange,
  onVariantSelect,
}: ProductCardProps) {
  const hasVariants = !!(
    product.variants &&
    product.variants.length > 0 &&
    activeVariantId
  );

  return (
    <div
      className={`relative bg-white rounded-[10px] p-2 lg:p-3 border-2 flex flex-col items-center lg:flex-row gap-2 lg:gap-3 transition-colors h-full ${
        selected ? "border-[#4E2FD2]" : "border-transparent"
      }`}
      style={{ boxShadow: "0 1px 4px 0 rgba(0,0,0,0.06)" }}>
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-2 left-2 bg-[#4E2FD2] text-white text-[10px] font-medium px-2 py-0.5 rounded-full z-10">
          {product.badge}
        </span>
      )}

      {/* Image */}
      <div className="flex items-center justify-center shrink-0 lg:w-22.5 pt-4 lg:pt-4">
        <img
          src={product.image}
          alt={product.title}
          className="w-28 h-28 md:w-24 md:h-24 lg:w-full lg:h-auto object-contain"
        />
      </div>

      {/* Content — gap-2 keeps uniform spacing between all rows */}
      <div className="flex flex-col flex-1 min-w-full md:min-w-0 lg:min-w-0 px-2 gap-2 md:gap-1">
        {/* Title */}
        <h3 className="text-[13px] md:text-[14px] lg:text-[16px] font-semibold text-[#0B0D10] leading-tight">
          {product.title}
        </h3>

        {/* Description */}
        {product.description && (
          <p className="text-[11px] md:text-[13px] lg:text-[14px] text-gray-500 leading-snug md:mb-1">
            {product.description}{" "}
            {product.learnMoreUrl && (
              <a
                href={product.learnMoreUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[#4E2FD2] underline font-medium">
                Learn More
              </a>
            )}
          </p>
        )}

        {/* Variants (only if present) */}
        {hasVariants && (
          <VariantSelector
            variants={product.variants!}
            activeVariantId={activeVariantId!}
            onSelect={onVariantSelect}
          />
        )}

        {/* Stepper + Price — mt-auto pushes to bottom but gap-2 prevents sticking */}
        <div className="flex items-center justify-between md:mt-1">
          <QuantityStepper
            qty={qty}
            onChange={onQtyChange}
            disabled={!product.hasControl}
          />
          <div className="flex gap-2 md:flex-row lg:flex-col items-end md:items-center lg:items-end md:gap-1 lg:gap-0">
            {product.comparePrice && (
              <span className="text-[16px] text-[#D8392B] line-through leading-none">
                ${product.comparePrice.toFixed(2)}
                {product.priceUnit ?? ""}
              </span>
            )}
            <span className="text-[16px] text-[#575757] leading-none">
              ${product.price.toFixed(2)}
              {product.priceUnit ?? ""}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
