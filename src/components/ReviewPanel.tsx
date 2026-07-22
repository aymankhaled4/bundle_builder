import { QuantityStepper } from "./QuantityStepper";
import type { Product } from "../types";
import carbonDeliveryIcon from "../icons/carbon_delivery.svg";

interface ReviewLine {
  productId: string;
  variantId?: string;
  label: string;
  variantLabel?: string;
  qty: number;
  product: Product;
}

interface ReviewPanelProps {
  linesByCategory: Record<string, ReviewLine[]>;
  total: number;
  compareTotal: number;
  savings: number;
  onQtyChange: (
    productId: string,
    variantId: string | undefined,
    qty: number,
  ) => void;
  onSave: () => void;
  saved?: boolean;
}

const categoryLabels: Record<string, string> = {
  cameras: "CAMERAS",
  sensors: "SENSORS",
  protection: "ACCESSORIES",
  plan: "PLAN",
};

const categoryLabelsMobile: Record<string, string> = {
  cameras: "CAMERAS",
  sensors: "SENSORS",
  protection: "ACCESSORIES",
  plan: "HOME MONITORING PLAN",
};

const categoryOrder = ["cameras", "sensors", "protection", "plan"];

/** Carbon-neutral delivery truck icon (IBM Carbon / custom) */
function CarbonDeliveryIcon() {
  return (
    <div className="w-10 h-10 rounded bg-white flex items-center justify-center shrink-0">
      <img src={carbonDeliveryIcon} alt="" className="w-7 h-7" />
    </div>
  );
}

/** Small shield icon used next to Cam Unlimited plan */
function PlanShieldIcon() {
  return (
    <img
      src="/images/plan-cam-unlimited.png"
      alt=""
      className="w-8 h-8 object-contain shrink-0"
    />
  );
}

export function ReviewPanel({
  linesByCategory,
  total,
  compareTotal,
  savings,
  onQtyChange,
  onSave,
  saved,
}: ReviewPanelProps) {
  return (
    <div className="bg-[#edf4ff] md:rounded-[10px] p-4 md:p-5">
      {/* ── Tablet: 2-col layout. Mobile/Desktop: single col ── */}
      <div className="flex flex-col md:flex-row gap-4 md:gap-9 lg:flex-col lg:gap-0">
        {/* ── LEFT column (on tablet): header + line items + shipping ── */}
        <div className="flex flex-col flex-1">
          {/* Header */}
          <div className="mb-1">
            <p className="inline md:hidden lg:inline text-[12px] font-medium tracking-[1.3px] text-[#484848] uppercase mb-5">
              Review
            </p>
            <h2 className="text-[22px] mt-2 md:pt-2 font-bold tracking-[0.6px] text-[#1F1F1F] leading-tight">
              Your security system
            </h2>
            <p className="text-[14px] font-normal tracking-[0.3px] text-[#1F1F1FBF] mt-1 leading-snug">
              Review your personalized protection system designed to keep what
              matters most safe.
            </p>
          </div>

          {/* Line items by category */}
          {categoryOrder.map((category) => {
            const lines = linesByCategory[category];
            if (!lines || lines.length === 0) return null;

            const isPlan = category === "plan";

            return (
              <div
                key={category}
                className="mt-2 border-t border-[#CED6DE] pt-3">
                <p className="text-[12px] font-light tracking-widest text-[#A8B2BD] uppercase mb-1">
                  <span className="md:hidden">
                    {categoryLabelsMobile[category]}
                  </span>
                  <span className="hidden md:inline">
                    {categoryLabels[category]}
                  </span>
                </p>

                {lines.map((line) => {
                  const lineTotal = line.product.price * line.qty;
                  const lineCmp = line.product.comparePrice
                    ? line.product.comparePrice * line.qty
                    : null;
                  const isFree = line.product.price === 0;
                  const hasPriceUnit = !!line.product.priceUnit;

                  return (
                    <div
                      key={`${line.productId}-${line.variantId ?? "base"}`}
                      className="flex items-center justify-between py-1.5 gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {isPlan ? (
                          <PlanShieldIcon />
                        ) : (
                          <div className="w-10 h-10 rounded bg-white flex items-center justify-center shrink-0">
                            <img
                              src={line.product.image}
                              alt=""
                              className="w-10 h-10 object-contain"
                            />
                          </div>
                        )}

                        {isPlan ? (
                          <span className="text-[15px] font-bold text-gray-900">
                            Cam{" "}
                            <span className="text-[#4E2FD2]">Unlimited</span>
                          </span>
                        ) : (
                          <div className="flex flex-col leading-tight">
                            <span className="text-[14px] font-medium text-[#0B0D10]">
                              {line.label}
                            </span>
                            {line.variantLabel && (
                              <span className="text-[11px] text-gray-400 mt-0.5">
                                {line.variantLabel}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex items-center md:justify-between gap-3 shrink-0">
                        {!isPlan && (
                          <QuantityStepper
                            qty={line.qty}
                            disabled={!line.product.hasControl}
                            onChange={(qty) =>
                              onQtyChange(line.productId, line.variantId, qty)
                            }
                          />
                        )}
                        <div className="text-right min-w-14 md:min-w-0 md:flex md:gap-2.5">
                          {lineCmp && (
                            <p className="text-[14px] text-[#6F7882] line-through leading-none">
                              ${lineCmp.toFixed(2)}
                              {hasPriceUnit ? line.product.priceUnit : ""}
                            </p>
                          )}
                          {isFree ? (
                            <p className="text-[14px] font-semibold text-[#4E2FD2] leading-none mt-0.5 md:mt-0">
                              FREE
                            </p>
                          ) : (
                            <p className="text-[14px] font-semibold text-[#4E2FD2] leading-none mt-0.5 md:mt-0">
                              ${lineTotal.toFixed(2)}
                              {hasPriceUnit ? line.product.priceUnit : ""}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })}

          {/* Fast Shipping */}
          <div className="mt-4 border-t border-gray-300/60 pt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <CarbonDeliveryIcon />
              <span className="text-[14px] font-medium text-[#0B0D10]">
                Fast Shipping
              </span>
            </div>
            <div className="text-right md:flex md:gap-2.5">
              <p className="text-[14px] text-[#6F7882] line-through leading-none">
                $5.99
              </p>
              <p className="text-[14px] font-semibold text-[#4E2FD2] leading-none mt-0.5 md:mt-0">
                FREE
              </p>
            </div>
          </div>
        </div>

        {/* ── RIGHT column (on tablet): badge + guarantee + totals + checkout ── */}
        <div className="flex flex-col md:w-100 lg:w-full md:justify-start">
          {/* Tablet-only: badge + 30-day guarantee row */}
          <div className="hidden md:flex lg:hidden items-center gap-4 md:mt-4 mb-4">
            <img
              src="/images/badge.png"
              alt="100% Wyze satisfaction guarantee"
              className="w-22 h-22 object-contain shrink-0"
            />
            <div className="flex flex-col gap-2 w-60">
              <p className="text-[15px] font-medium text-[#0B0D10] leading-snug">
                30-day hassle-free returns
              </p>
              <p className="text-[13px] tracking-[0.5px] text-[#1F1F1F] mt-1 leading-snug">
                If you're not totally in love with the product, we will refund
                you 100%.
              </p>
            </div>
          </div>

          {/* Mobile-only: badge on left + financing pill + totals on right */}
          <div className="flex md:hidden items-center justify-between gap-3 mt-4">
            <img
              src="/images/badge.png"
              alt="100% Wyze satisfaction guarantee"
              className="w-20 h-20 object-contain shrink-0"
            />
            <div className="flex flex-col items-end gap-3">
              <span className="bg-[#4E2FD2] text-white text-[11px] font-medium px-2 py-1 rounded">
                as low as $19.19/mo
              </span>
              <div className="flex items-center gap-2">
                <p className="text-[20px] text-[#6F7882] line-through leading-none">
                  ${compareTotal.toFixed(2)}
                </p>
                <p className="text-[24px] font-bold text-[#4E2FD2] leading-none">
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Tablet-only: financing pill + totals (no badge here, badge is above) */}
          <div className="hidden md:flex lg:hidden items-center justify-between gap-3">
            <span className="bg-[#4E2FD2] text-white text-[11px] font-medium px-2 py-1 rounded shrink-0">
              as low as $19.19/mo
            </span>
            <div className="flex items-center gap-2">
              <p className="text-[16px] text-[#6F7882] line-through leading-none">
                ${compareTotal.toFixed(2)}
              </p>
              <p className="text-[22px] font-bold text-[#4E2FD2] leading-none">
                ${total.toFixed(2)}
              </p>
            </div>
          </div>

          {/* Desktop-only: badge row (hidden on tablet) */}
          <div className="hidden lg:flex items-end justify-between gap-3 mt-4">
            <img
              src="/images/badge.png"
              alt="100% Wyze satisfaction guarantee"
              className="w-19.5 h-19.5 object-contain shrink-0"
            />
            <div className="flex flex-col items-end gap-1">
              <span className="bg-[#4E2FD2] text-white text-[11px] font-medium px-2 py-0.75 rounded">
                as low as $19.19/mo
              </span>
              <div className="flex items-center gap-2">
                <p className="text-[18px] text-[#6F7882] line-through">
                  ${compareTotal.toFixed(2)}
                </p>
                <p className="text-[24px] font-bold text-[#4E2FD2]">
                  ${total.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* Savings */}
          {savings > 0 && (
            <p className="text-[12px] font-semibold text-[#0AA288] text-center mt-3">
              Congrats! You're saving ${savings.toFixed(2)} on your security
              bundle!
            </p>
          )}

          {/* Checkout */}
          <button
            type="button"
            className="w-full bg-[#4e2fd2] hover:bg-indigo-600 text-white font-bold text-[17px] py-3 mt-0.5 rounded cursor-pointer transition-colors">
            Checkout
          </button>

          {/* Save link */}
          <button
            type="button"
            onClick={onSave}
            className="w-full text-center text-[14px] underline text-[#484848] mt-2 hover:text-gray-700 transition-colors cursor-pointer">
            Save my system for later
          </button>
          {saved && (
            <p className="text-center text-[13px] font-medium text-[#0AA288] mt-1 transition-opacity">
              ✓ System saved successfully!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
