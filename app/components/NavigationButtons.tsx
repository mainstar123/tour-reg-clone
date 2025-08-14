interface NavigationButtonsProps {
  currentStep: number;
  canProceed: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export default function NavigationButtons({
  currentStep,
  canProceed,
  onPrevious,
  onNext,
}: NavigationButtonsProps) {
  return (
    <div className="flex justify-between mt-8 pt-6 border-t">
      <button
        onClick={onPrevious}
        className={`px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
          currentStep === 1
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
        }`}
        disabled={currentStep === 1}
      >
        Previous
      </button>

      {currentStep < 3 && (
        <button
          onClick={onNext}
          className={`px-6 py-2 rounded-lg font-medium transition-colors cursor-pointer whitespace-nowrap ${
            canProceed
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
          disabled={!canProceed}
        >
          {currentStep === 2 ? "Review Registration" : "Next Step"}
        </button>
      )}
    </div>
  );
}
