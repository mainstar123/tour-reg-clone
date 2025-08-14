import { Tournament, TournamentTeam, Team } from "../types";
import {
  getEligibleTeams,
  getClassificationsForTeam,
  getTournamentsWithoutTeams,
} from "../utils/tournamentUtils";

interface TeamAssignmentProps {
  selectedTournaments: string[];
  tournamentTeamSelections: Record<string, TournamentTeam[]>;
  tournaments: Tournament[];
  myTeams: Record<string, Team>;
  onTeamSelect: (tournamentId: string, teamKey: string, tournament: Tournament) => void;
  onUpdateTeamSelection: (
    tournamentId: string,
    teamIndex: number,
    field: string,
    value: string
  ) => void;
  onRemoveTeamFromTournament: (tournamentId: string, teamIndex: number) => void;
  onSelectAllTeamsForTournament: (tournamentId: string, tournament: Tournament) => void;
  onClearAllTeamsForTournament: (tournamentId: string) => void;
}

export default function TeamAssignment({
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
  myTeams,
  onTeamSelect,
  onUpdateTeamSelection,
  onRemoveTeamFromTournament,
  onSelectAllTeamsForTournament,
  onClearAllTeamsForTournament,
}: TeamAssignmentProps) {
  const tournamentsWithoutTeams = getTournamentsWithoutTeams(
    selectedTournaments,
    tournamentTeamSelections
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Assign Teams to Tournaments</h2>
          <p className="text-gray-600">
            Click teams to add/remove them from tournaments. Multiple teams allowed per tournament.
          </p>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Teams Assigned</div>
          <div className="text-lg font-semibold text-blue-600">
            {Object.values(tournamentTeamSelections).reduce(
              (total, teams) => total + teams.length,
              0
            )}{" "}
            total
          </div>
        </div>
      </div>

      {tournamentsWithoutTeams.length > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <i className="ri-alert-line text-yellow-600 mr-2"></i>
            <div>
              <div className="text-sm font-medium text-yellow-800">
                Tournaments without teams assigned:
              </div>
              <div className="text-sm text-yellow-700 mt-1">
                {tournamentsWithoutTeams
                  .map((id) => {
                    const tournament = tournaments.find((t) => t.id === id);
                    return tournament?.name;
                  })
                  .join(", ")}
              </div>
              <div className="text-xs text-yellow-600 mt-1">
                You can proceed without assigning teams to these tournaments.
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        {selectedTournaments.map((tournamentId) => {
          const tournament = tournaments.find((t) => t.id === tournamentId);
          const eligibleTeams = getEligibleTeams(tournament!);
          const assignedTeams = tournamentTeamSelections[tournamentId] || [];

          return (
            <div key={tournamentId} className="border rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{tournament?.name}</h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <i className="ri-map-pin-line mr-2"></i>
                    {tournament?.location}
                    <i className="ri-calendar-line ml-4 mr-2"></i>
                    {tournament?.dates}
                  </div>
                </div>
                <div className="flex items-center">
                  <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm mr-3">
                    {assignedTeams.length} team{assignedTeams.length !== 1 ? "s" : ""} assigned
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full ${
                      assignedTeams.length > 0 ? "bg-green-500" : "bg-gray-300"
                    }`}
                  ></div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-medium text-gray-700">
                      Available Teams (click to add)
                    </label>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => onSelectAllTeamsForTournament(tournamentId, tournament!)}
                        className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full hover:bg-blue-200 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Select All
                      </button>
                      {assignedTeams.length > 0 && (
                        <button
                          onClick={() => onClearAllTeamsForTournament(tournamentId)}
                          className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full hover:bg-red-200 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Clear All
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    {eligibleTeams.map((teamKey) => {
                      const isInTournament = assignedTeams.some((t) => t.team === teamKey);

                      return (
                        <button
                          key={teamKey}
                          className={`w-full px-3 py-2 rounded-lg border text-sm font-medium transition-colors text-left ${
                            isInTournament
                              ? "bg-green-100 text-green-800 border-green-300"
                              : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                          }`}
                          onClick={() => onTeamSelect(tournamentId, teamKey, tournament!)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <div>{myTeams[teamKey].name}</div>
                              <div className="text-xs opacity-75">
                                {myTeams[teamKey].players.length} players
                              </div>
                            </div>
                            {isInTournament && <i className="ri-check-line text-green-600"></i>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Assigned Teams ({assignedTeams.length})
                  </label>
                  {assignedTeams.length > 0 ? (
                    <div className="space-y-3">
                      {assignedTeams.map((team, index) => (
                        <div
                          key={index}
                          className="bg-blue-50 border border-blue-200 rounded-lg p-3"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className="font-medium text-blue-900">
                              {myTeams[team.team]?.name || team.team}
                            </div>
                            <button
                              onClick={() => onRemoveTeamFromTournament(tournamentId, index)}
                              className="w-6 h-6 flex items-center justify-center text-red-600 hover:bg-red-100 rounded cursor-pointer"
                            >
                              <i className="ri-close-line text-sm"></i>
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-xs text-gray-600">Age Group</label>
                              <select
                                value={team.ageGroup}
                                onChange={(e) =>
                                  onUpdateTeamSelection(
                                    tournamentId,
                                    index,
                                    "ageGroup",
                                    e.target.value
                                  )
                                }
                                className="w-full text-xs bg-white border border-gray-300 rounded px-2 py-1 pr-8"
                              >
                                {tournament?.ageGroups
                                  .filter((age) => {
                                    const teamAge = team.team.includes("17U")
                                      ? "17U"
                                      : team.team.includes("15U")
                                      ? "15U"
                                      : "13U";
                                    return age === teamAge;
                                  })
                                  .map((age) => (
                                    <option key={age} value={age}>
                                      {age}
                                    </option>
                                  ))}
                              </select>
                            </div>

                            {!team.team.includes("17U") && !team.team.includes("15U") && (
                              <div>
                                <label className="text-xs text-gray-600">Classification</label>
                                <select
                                  value={team.classification}
                                  onChange={(e) =>
                                    onUpdateTeamSelection(
                                      tournamentId,
                                      index,
                                      "classification",
                                      e.target.value
                                    )
                                  }
                                  className="w-full text-xs bg-white border border-gray-300 rounded px-2 py-1 pr-8"
                                >
                                  <option value="">Select...</option>
                                  {getClassificationsForTeam(team.team, tournament!).map(
                                    (classification) => (
                                      <option key={classification} value={classification}>
                                        {classification}
                                      </option>
                                    )
                                  )}
                                </select>
                              </div>
                            )}
                          </div>

                          <div className="text-xs text-green-600 mt-2 text-right">
                            ${tournament?.registrationFee}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500 italic bg-gray-50 p-4 rounded-lg text-center">
                      No teams assigned yet
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
