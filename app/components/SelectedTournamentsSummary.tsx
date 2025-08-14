interface SelectedTournamentsSummaryProps {
  selectedTournaments: string[];
  tournamentTeamSelections: Record<
    string,
    Array<{ team: string; ageGroup: string; classification: string }>
  >;
  tournaments: Array<{ id: string; name: string; registrationFee: number }>;
  onTournamentSelect: (tournamentId: string) => void;
}

export default function SelectedTournamentsSummary({
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
  onTournamentSelect,
}: SelectedTournamentsSummaryProps) {
  if (selectedTournaments.length === 0) return null;

  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
      <h4 className="font-medium text-blue-900 mb-2">
        Selected Tournaments ({selectedTournaments.length})
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {selectedTournaments.map((id) => {
          const tournament = tournaments.find((t) => t.id === id);
          const assignedTeams = tournamentTeamSelections[id] || [];

          return (
            <div
              key={id}
              className="flex items-center justify-between bg-white rounded p-2 text-sm"
            >
              <span className="text-gray-900 truncate flex-1 pr-2">
                {tournament?.name.replace("Perfect Game ", "PG ")}
              </span>
              <div className="flex items-center space-x-2">
                <span className="text-blue-600 font-medium">{assignedTeams.length} teams</span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTournamentSelect(id);
                  }}
                  className="w-5 h-5 flex items-center justify-center text-red-500 hover:bg-red-50 rounded cursor-pointer"
                >
                  <i className="ri-close-line text-xs"></i>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
