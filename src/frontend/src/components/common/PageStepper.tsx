import { Check } from "lucide-react";

interface Step {
  label: string;
}

interface PageStepperProps {
  steps: Step[];
  currentStep: number; // 1-based
  onStepClick?: (step: number) => void;
}

export default function PageStepper({
  steps,
  currentStep,
  onStepClick,
}: PageStepperProps) {
  return (
    <div className="w-full mb-6">
      {/* Mobile: horizontal scrollable pill tabs */}
      <div className="flex md:hidden overflow-x-auto gap-0 pb-1 -mx-1 px-1 scrollbar-hide">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => onStepClick?.(stepNum)}
              className={`flex-shrink-0 flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-sm mr-1 transition-all ${
                isActive
                  ? "bg-[#0b3c6d] text-white shadow-sm"
                  : isCompleted
                    ? "bg-green-100 text-green-700 border border-green-300"
                    : "bg-gray-50 text-gray-400 border border-gray-200"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isActive
                    ? "bg-white text-[#0b3c6d]"
                    : isCompleted
                      ? "bg-green-500 text-white"
                      : "bg-gray-200 text-gray-400"
                }`}
              >
                {isCompleted ? <Check size={11} strokeWidth={3} /> : stepNum}
              </span>
              <span className="whitespace-nowrap">{step.label}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop: horizontal stepper bar with arrow chevrons */}
      <div className="hidden md:flex items-center bg-white border border-[#d0dce8] rounded-sm overflow-hidden">
        {steps.map((step, idx) => {
          const stepNum = idx + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          const isLast = idx === steps.length - 1;
          return (
            <button
              key={step.label}
              type="button"
              onClick={() => onStepClick?.(stepNum)}
              className={`relative flex items-center gap-2 px-4 py-2.5 text-xs font-medium flex-1 transition-all ${
                isActive
                  ? "bg-[#0b3c6d] text-white"
                  : isCompleted
                    ? "bg-green-600 text-white"
                    : "bg-[#f3f7fb] text-[#5a6e82] hover:bg-[#e8f0f7]"
              } ${!isLast ? "border-r border-white/20" : ""}`}
            >
              {/* Step number / check circle */}
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  isActive
                    ? "bg-white text-[#0b3c6d]"
                    : isCompleted
                      ? "bg-white/30 text-white"
                      : "bg-[#d0dce8] text-[#5a6e82]"
                }`}
              >
                {isCompleted ? <Check size={12} strokeWidth={3} /> : stepNum}
              </span>
              <span className="whitespace-nowrap">{step.label}</span>

              {/* Arrow chevron at right edge */}
              {!isLast && (
                <span
                  className={`absolute right-0 top-0 h-full flex items-center ${
                    isActive
                      ? "text-[#0b3c6d]"
                      : isCompleted
                        ? "text-green-600"
                        : "text-[#f3f7fb]"
                  }`}
                  aria-hidden="true"
                  style={{
                    right: -10,
                    zIndex: 1,
                    pointerEvents: "none",
                  }}
                >
                  <svg
                    width="10"
                    height="40"
                    viewBox="0 0 10 40"
                    fill="none"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d="M0 0 L10 20 L0 40 Z" fill="currentColor" />
                  </svg>
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Mobile: current step label */}
      <div className="md:hidden mt-2 text-xs text-[#0b3c6d] font-semibold px-1">
        Step {currentStep} of {steps.length}: {steps[currentStep - 1]?.label}
      </div>
    </div>
  );
}
