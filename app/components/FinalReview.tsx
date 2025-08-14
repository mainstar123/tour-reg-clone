import { Tournament, TournamentTeam, Team } from "../types";
import {
  getTotalFees,
  getTotalTeamCount,
  getTournamentsWithoutTeams,
  getTeamTournaments,
} from "../utils/tournamentUtils";

interface FinalReviewProps {
  selectedTournaments: string[];
  tournamentTeamSelections: Record<string, TournamentTeam[]>;
  tournaments: Tournament[];
  myTeams: Record<string, Team>;
  viewByTeam: boolean;
  onViewByTeamChange: (viewByTeam: boolean) => void;
  onSubmitRegistration: () => void;
  onGoBack: () => void;
}

export default function FinalReview({
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
  myTeams,
  viewByTeam,
  onViewByTeamChange,
  onSubmitRegistration,
  onGoBack,
}: FinalReviewProps) {
  const totalFees = getTotalFees(selectedTournaments, tournamentTeamSelections, tournaments);
  const totalTeamCount = getTotalTeamCount(selectedTournaments, tournamentTeamSelections);
  const tournamentsWithoutTeams = getTournamentsWithoutTeams(
    selectedTournaments,
    tournamentTeamSelections
  );
  const teamTournaments = getTeamTournaments(
    selectedTournaments,
    tournamentTeamSelections,
    tournaments,
    myTeams
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Final Review & Submit</h2>

        <div className="flex items-center bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onViewByTeamChange(false)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              !viewByTeam ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <i className="ri-trophy-line mr-2"></i>
            By Tournament
          </button>
          <button
            onClick={() => onViewByTeamChange(true)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
              viewByTeam ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900"
            }`}
          >
            <i className="ri-team-line mr-2"></i>
            By Team
          </button>
        </div>
      </div>

      {tournamentsWithoutTeams.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-6">
          <div className="flex items-center">
            <i className="ri-alert-line text-orange-600 mr-2"></i>
            <div>
              <div className="text-sm font-medium text-orange-800">
                Note: The following tournaments have no teams assigned and will be skipped:
              </div>
              <div className="text-sm text-orange-700 mt-1">
                {tournamentsWithoutTeams
                  .map((id) => {
                    const tournament = tournaments.find((t) => t.id === id);
                    return tournament?.name;
                  })
                  .join(", ")}
              </div>
            </div>
          </div>
        </div>
      )}

      {!viewByTeam ? (
        <div className="space-y-4 mb-8">
          {selectedTournaments
            .filter((id) => {
              const teams = tournamentTeamSelections[id] || [];
              return teams.length > 0;
            })
            .map((tournamentId) => {
              const tournament = tournaments.find((t) => t.id === tournamentId);
              const assignedTeams = tournamentTeamSelections[tournamentId] || [];

              return (
                <div
                  key={tournamentId}
                  className="border rounded-lg p-6 bg-green-50 border-green-200"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">{tournament?.name}</h3>
                      <div className="flex items-center text-gray-600 mt-1">
                        <i className="ri-map-pin-line mr-2"></i>
                        {tournament?.location}
                        <i className="ri-calendar-line ml-4 mr-2"></i>
                        {tournament?.dates}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-green-600">
                        ${assignedTeams.length * (tournament?.registrationFee || 0)}
                      </div>
                      <div className="text-xs text-gray-500">{assignedTeams.length} teams</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {assignedTeams.map((team, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-white rounded p-2 text-sm"
                      >
                        <span className="font-medium text-blue-600">
                          {myTeams[team.team]?.name || team.team} • {team.ageGroup}
                          {!team.team.includes("17U") &&
                            !team.team.includes("15U") &&
                            team.classification &&
                            ` • ${team.classification}`}
                        </span>
                        <span className="text-green-600 font-medium">
                          ${tournament?.registrationFee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      ) : (
        <div className="space-y-4 mb-8">
          {Object.entries(teamTournaments)
            .filter(([_, tournaments]) => tournaments.length > 0)
            .map(([teamKey, tournaments]) => {
              const totalTeamFee = tournaments.reduce(
                (sum, t) => sum + t.tournament.registrationFee,
                0
              );

              return (
                <div key={teamKey} className="border rounded-lg p-6 bg-blue-50 border-blue-200">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {myTeams[teamKey].name}
                      </h3>
                      <div className="text-sm text-gray-600 mt-1">
                        {myTeams[teamKey].players.length} players • {tournaments.length} tournament
                        {tournaments.length !== 1 ? "s" : ""}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-blue-600">${totalTeamFee}</div>
                      <div className="text-xs text-gray-500">total for team</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    {tournaments.map((tournamentData, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between bg-white rounded p-3 text-sm"
                      >
                        <div className="flex-1">
                          <div className="font-medium text-green-700">
                            {tournamentData.tournament.name}
                          </div>
                          <div className="flex items-center text-gray-600 text-xs mt-1">
                            <i className="ri-map-pin-line mr-1"></i>
                            <span className="mr-3">{tournamentData.tournament.location}</span>
                            <i className="ri-calendar-line mr-1"></i>
                            <span>{tournamentData.tournament.dates}</span>
                          </div>
                          <div className="text-xs text-blue-600 mt-1">
                            {tournamentData.team.ageGroup}
                            {!teamKey.includes("17U") &&
                              !teamKey.includes("15U") &&
                              tournamentData.team.classification &&
                              ` • ${tournamentData.team.classification}`}
                          </div>
                        </div>
                        <span className="text-green-600 font-medium">
                          ${tournamentData.tournament.registrationFee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
        </div>
      )}

      {totalTeamCount > 0 ? (
        <>
          <div className="bg-blue-50 rounded-lg p-6 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-900">
                Total Perfect Game Registration:
              </span>
              <span className="text-3xl font-bold text-blue-600">${totalFees}</span>
            </div>
            <div className="text-sm text-gray-600 mt-2">
              {totalTeamCount} team registrations across{" "}
              {
                selectedTournaments.filter((id) => {
                  const teams = tournamentTeamSelections[id] || [];
                  return teams.length > 0;
                }).length
              }{" "}
              tournaments
            </div>
          </div>

          <button
            onClick={onSubmitRegistration}
            className="w-full bg-green-600 text-white py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Submit All Registrations & Pay ${totalFees}
          </button>
        </>
      ) : (
        <div className="bg-gray-50 rounded-lg p-8 text-center">
          <i className="ri-information-line text-gray-400 text-4xl mb-4"></i>
          <h3 className="text-lg font-medium text-gray-600 mb-2">No Teams Assigned</h3>
          <p className="text-gray-500 mb-4">
            You haven't assigned any teams to tournaments. Go back to assign teams or cancel this
            registration.
          </p>
          <button
            onClick={onGoBack}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Go Back to Assign Teams
          </button>
        </div>
      )}
    </div>
  );
}
