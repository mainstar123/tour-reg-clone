import { Tournament, TournamentTeam, Team } from "../types";
import { getTotalFees, getTotalTeamCount } from "../utils/tournamentUtils";

interface RegistrationTrackerProps {
  selectedTournaments: string[];
  tournamentTeamSelections: Record<string, TournamentTeam[]>;
  tournaments: Tournament[];
  myTeams: Record<string, Team>;
  onRemoveTeam: (tournamentId: string, teamToRemove: string) => void;
}

export default function RegistrationTracker({
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
  myTeams,
  onRemoveTeam,
}: RegistrationTrackerProps) {
  const totalFees = getTotalFees(selectedTournaments, tournamentTeamSelections, tournaments);
  const totalTeamCount = getTotalTeamCount(selectedTournaments, tournamentTeamSelections);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Registration Tracker</h3>

      {selectedTournaments.length === 0 ? (
        <div className="space-y-4">
          <p className="text-gray-500 text-sm">Select tournaments to track your teams</p>
          <div className="bg-gray-50 rounded-lg p-4 text-center">
            <i className="ri-calendar-check-line text-gray-300 text-3xl mb-2"></i>
            <p className="text-xs text-gray-400">No tournaments selected yet</p>
            <p className="text-xs text-gray-400 mt-1">
              Use the planner tools or browse tournaments to get started
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {selectedTournaments.map((id) => {
            const tournament = tournaments.find((t) => t.id === id);
            const teams = tournamentTeamSelections[id] || [];
            const isComplete =
              teams.length > 0 &&
              teams.every(
                (team) =>
                  team.team &&
                  team.ageGroup &&
                  (team.team.includes("17U") || team.team.includes("15U") || team.classification)
              );

            return (
              <div key={id} className="border rounded-lg p-3 bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <div className="text-sm font-medium text-gray-900 truncate pr-2">
                    {tournament?.name.replace("Perfect Game ", "PG ")}
                  </div>
                  <div
                    className={`w-3 h-3 rounded-full flex-shrink-0 ${
                      isComplete
                        ? "bg-green-500"
                        : teams.length > 0
                        ? "bg-yellow-400"
                        : "bg-gray-300"
                    }`}
                  ></div>
                </div>

                {teams.length > 0 ? (
                  <div className="space-y-2">
                    {teams.map((team, index) => (
                      <div key={index} className="bg-white rounded p-2 border">
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="text-xs font-medium text-blue-600 truncate">
                              {myTeams[team.team]?.name || team.team}
                            </div>
                            <div className="text-xs text-gray-600">
                              {team.ageGroup}
                              {!team.team.includes("17U") &&
                                !team.team.includes("15U") &&
                                team.classification &&
                                ` • ${team.classification}`}
                            </div>
                          </div>
                          <button
                            onClick={() => onRemoveTeam(id, team.team)}
                            className="w-5 h-5 flex items-center justify-center text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer ml-2 flex-shrink-0"
                            title="Remove team"
                          >
                            <i className="ri-close-line text-xs"></i>
                          </button>
                        </div>
                      </div>
                    ))}
                    <div className="text-xs text-green-600 mt-2 text-right">
                      ${teams.length * (tournament?.registrationFee || 0)} total
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-gray-500 bg-yellow-50 border border-yellow-200 rounded p-2 text-center">
                    No teams assigned
                  </div>
                )}
              </div>
            );
          })}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-900">Total Fee:</span>
              <span className="text-lg font-bold text-blue-600">${totalFees}</span>
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {totalTeamCount} total team registrations
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
