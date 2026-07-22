import { useState } from "react";
import stepsData from "./data/steps.json";
import productsData from "./data/products.json";
import type { Step, Product } from "./types";
import { useBundleState } from "./hooks/useBundleState";
import { AccordionStep } from "./components/AccordionStep";
import { ReviewPanel } from "./components/ReviewPanel";

import cameraIcon from "./icons/camera.svg";
import shieldIcon from "./icons/shield.svg";
import sensorIcon from "./icons/sensor.svg";
import protectionIcon from "./icons/protection.svg";

const steps = stepsData as Step[];
const products = productsData as Product[];

const iconByStepId: Record<string, string> = {
  cameras: cameraIcon,
  plan: shieldIcon,
  sensors: sensorIcon,
  protection: protectionIcon,
};

function App() {
  const {
    expandedStep,
    setExpandedStep,
    getQty,
    setQty,
    selectVariant,
    activeVariant,
    isProductSelected,
    stepSelectedCount,
    getReviewLinesByCategory,
    getTotals,
    saveForLater,
  } = useBundleState();

  const [saved, setSaved] = useState(false);

  function handleSave() {
    saveForLater();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const { total, compareTotal, savings } = getTotals();
  const linesByCategory = getReviewLinesByCategory();

  return (
    <div className="max-w-7xl mx-auto md:p-6 flex flex-col md:gap-6 lg:grid lg:grid-cols-[1fr_380px] items-start overflow-x-hidden">
      {/* Mobile-only heading */}
      <h1 className="block md:hidden text-[32px] font-bold text-[#0B0D10] text-center w-full mt-2 mb">
        Let's get started!
      </h1>

      {/* Accordion steps */}
      <div className="flex flex-col gap-0 w-full">
        {steps.map((step, index) => {
          const stepProducts = products.filter((p) =>
            step.productIds.includes(p.id),
          );
          const isExpanded = expandedStep === step.id;
          const nextStep = steps[index + 1];

          return (
            <AccordionStep
              key={step.id}
              step={step}
              icon={iconByStepId[step.id]}
              products={stepProducts}
              isExpanded={isExpanded}
              selectedCount={stepSelectedCount(step.productIds)}
              onToggle={() => setExpandedStep(isExpanded ? null : step.id)}
              onNext={nextStep ? () => setExpandedStep(nextStep.id) : undefined}
              nextLabel={nextStep ? `Next: ${nextStep.title}` : undefined}
              getQty={getQty}
              getActiveVariant={(productId) => activeVariant[productId]}
              isSelected={isProductSelected}
              onQtyChange={(productId, variantId, qty) =>
                setQty(productId, variantId, qty)
              }
              onVariantSelect={(productId, variantId) =>
                selectVariant(productId, variantId)
              }
            />
          );
        })}
      </div>

      {/* Review panel — sticky on desktop, stacked below on tablet/mobile */}
      <div className="w-full lg:sticky lg:top-0">
        <ReviewPanel
          linesByCategory={linesByCategory}
          total={total}
          compareTotal={compareTotal}
          savings={savings}
          onQtyChange={(productId, variantId, qty) =>
            setQty(productId, variantId, qty)
          }
          onSave={handleSave}
          saved={saved}
        />
      </div>
    </div>
  );
}

export default App;
