import { CoachInfo } from "../types";

interface WelcomeSectionProps {
  coachInfo: CoachInfo;
  selectedTournaments: string[];
  tournamentTeamSelections: Record<
    string,
    Array<{ team: string; ageGroup: string; classification: string }>
  >;
  tournaments: Array<{ id: string; name: string; registrationFee: number }>;
}

export default function WelcomeSection({
  coachInfo,
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
}: WelcomeSectionProps) {
  return (
    <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <i className="ri-user-line text-blue-600 mr-3 text-xl"></i>
          <div>
            <h2 className="text-lg font-semibold text-blue-900">Welcome back, {coachInfo.name}!</h2>
            <p className="text-blue-700">
              Fast-track registration for your 5 Lightning teams across Perfect Game tournaments.
            </p>
          </div>
        </div>

        {selectedTournaments.length > 0 && (
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <div className="text-sm font-medium text-blue-900 mb-2">Teams Registered:</div>
            <div className="text-xs space-y-1">
              {selectedTournaments.map((id) => {
                const tournament = tournaments.find((t) => t.id === id);
                const teams = tournamentTeamSelections[id] || [];

                return (
                  <div key={id} className="flex items-center justify-between">
                    <span className="text-gray-600 truncate max-w-32">
                      {tournament?.name.replace("Perfect Game ", "PG ")}
                    </span>
                    <span className="text-blue-600 font-medium ml-2">
                      {teams.length} team{teams.length !== 1 ? "s" : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
