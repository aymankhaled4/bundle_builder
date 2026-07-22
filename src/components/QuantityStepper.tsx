interface QuantityStepperProps {
  qty: number;
  onChange: (qty: number) => void;
  disabled?: boolean;
}

export function QuantityStepper({
  qty,
  onChange,
  disabled,
}: QuantityStepperProps) {
  const btnBase =
    "w-5 h-5 md:w-4 md:h-4 lg:w-5 lg:h-5 flex items-center justify-center rounded border text-[16px] font-medium transition-colors";

  const btnEnabled =
    "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 active:bg-gray-100 cursor-pointer";

  const btnDisabled =
    "bg-[#f1f1f2] border-[#CED6DE] text-[#6b7280] cursor-not-allowed";

  return (
    <div className="flex items-center gap-2 md:gap-0.5">
      <button
        type="button"
        disabled={disabled || qty <= 0}
        onClick={() => onChange(qty - 1)}
        className={`${btnBase} ${disabled || qty <= 0 ? btnDisabled : btnEnabled}`}>
        −
      </button>

      <span className="w-5 text-center lg:text-[14px] md:text-[13px] font-medium text-[#0B0D10]">
        {qty}
      </span>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(qty + 1)}
        className={`${btnBase} ${disabled ? btnDisabled : btnEnabled}`}>
        +
      </button>
    </div>
  );
}
