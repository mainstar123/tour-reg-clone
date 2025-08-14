interface ActionButtonsProps {
  onSmartSeasonPlanner: () => void;
  onQuickRepeat: () => void;
  onClearAll: () => void;
  hasSelectedTournaments: boolean;
}

export default function ActionButtons({
  onSmartSeasonPlanner,
  onQuickRepeat,
  onClearAll,
  hasSelectedTournaments,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3 mb-6">
      <button
        onClick={onSmartSeasonPlanner}
        className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:from-purple-700 hover:to-blue-700 transition-all cursor-pointer whitespace-nowrap flex items-center"
      >
        <i className="ri-brain-line mr-2"></i>
        Smart Season Planner
      </button>

      <button
        onClick={onQuickRepeat}
        className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-700 hover:to-teal-700 transition-all cursor-pointer whitespace-nowrap flex items-center"
      >
        <i className="ri-refresh-line mr-2"></i>
        Quick Repeat Season
      </button>

      {hasSelectedTournaments && (
        <button
          onClick={onClearAll}
          className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors cursor-pointer whitespace-nowrap flex items-center"
        >
          <i className="ri-delete-bin-line mr-2"></i>
          Clear All
        </button>
      )}
    </div>
  );
}
