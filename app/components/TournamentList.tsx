import { Tournament, Team } from "../types";
import { getEligibleTeams } from "../utils/tournamentUtils";

interface TournamentListProps {
  tournaments: Tournament[];
  selectedTournaments: string[];
  tournamentTeamSelections: Record<
    string,
    Array<{ team: string; ageGroup: string; classification: string }>
  >;
  lastSeasonTournaments: Record<string, { teams: string[]; results: Record<string, string> }>;
  myTeams: Record<string, Team>;
  onTournamentSelect: (tournamentId: string) => void;
}

export default function TournamentList({
  tournaments,
  selectedTournaments,
  tournamentTeamSelections,
  lastSeasonTournaments,
  myTeams,
  onTournamentSelect,
}: TournamentListProps) {
  return (
    <div className="space-y-4">
      {tournaments.map((tournament) => {
        const eligibleTeams = getEligibleTeams(tournament);
        const isSelected = selectedTournaments.includes(tournament.id);
        const assignedTeamsCount = tournamentTeamSelections[tournament.id]?.length || 0;
        const lastSeasonData = lastSeasonTournaments[tournament.id];

        return (
          <div
            key={tournament.id}
            className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
              isSelected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-gray-300"
            }`}
            onClick={() => onTournamentSelect(tournament.id)}
          >
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{tournament.name}</h3>
                  {lastSeasonData && (
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-medium ml-2">
                      PLAYED LAST SEASON
                    </span>
                  )}
                  {isSelected && (
                    <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium ml-2">
                      SELECTED
                    </span>
                  )}
                </div>
                <div className="flex items-center text-gray-600 mb-2">
                  <i className="ri-map-pin-line mr-2"></i>
                  {tournament.location}
                  <i className="ri-calendar-line ml-4 mr-2"></i>
                  {tournament.dates}
                </div>

                {lastSeasonData && (
                  <div className="mb-3">
                    <span className="text-sm font-medium text-gray-700">Last season results:</span>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {Object.entries(lastSeasonData.results).map(([team, result]) => (
                        <span
                          key={team}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {myTeams[team]?.name.replace("Lightning ", "")} - {result}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mb-3">
                  <span className="text-sm font-medium text-gray-700">Eligible teams:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {eligibleTeams.map((teamKey) => (
                      <span
                        key={teamKey}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                      >
                        {myTeams[teamKey].name.replace("Lightning ", "")}
                      </span>
                    ))}
                  </div>
                </div>

                {isSelected && assignedTeamsCount > 0 && (
                  <div className="bg-blue-100 rounded p-2">
                    <span className="text-sm text-blue-800 font-medium">
                      {assignedTeamsCount} team{assignedTeamsCount !== 1 ? "s" : ""} pre-assigned
                    </span>
                  </div>
                )}
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">
                  ${tournament.registrationFee}
                </div>
                <div className="text-sm text-gray-500">per team</div>
                {isSelected && assignedTeamsCount > 0 && (
                  <div className="text-sm font-medium text-blue-600 mt-1">
                    ${assignedTeamsCount * tournament.registrationFee} total
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
