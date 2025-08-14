import { Tournament, Team } from "../types";
import { getEligibleTeams } from "../utils/tournamentUtils";

interface TournamentModalProps {
  isOpen: boolean;
  selectedDate: Date | null;
  selectedDateTournaments: Tournament[];
  selectedTournaments: string[];
  tournamentTeamSelections: Record<
    string,
    Array<{ team: string; ageGroup: string; classification: string }>
  >;
  myTeams: Record<string, Team>;
  onClose: () => void;
  onTournamentSelect: (tournament: Tournament) => void;
}

export default function TournamentModal({
  isOpen,
  selectedDate,
  selectedDateTournaments,
  selectedTournaments,
  tournamentTeamSelections,
  myTeams,
  onClose,
  onTournamentSelect,
}: TournamentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                Tournaments on{" "}
                {selectedDate?.toLocaleDateString("en-US", {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Click tournaments to add them to your selection
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded cursor-pointer"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {selectedDateTournaments.map((tournament) => {
            const isSelected = selectedTournaments.includes(tournament.id);
            const eligibleTeams = getEligibleTeams(tournament);

            return (
              <div
                key={tournament.id}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  isSelected
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                onClick={() => onTournamentSelect(tournament)}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h4 className="text-lg font-semibold text-gray-900">{tournament.name}</h4>
                      {isSelected && (
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium ml-2">
                          SELECTED
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-gray-600 mb-2">
                      <i className="ri-map-pin-line mr-2"></i>
                      {tournament.location}
                    </div>

                    <div className="mb-3">
                      <span className="text-sm font-medium text-gray-700">
                        Your eligible teams:
                      </span>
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

                    {isSelected && (
                      <div className="bg-blue-100 rounded p-2">
                        <span className="text-sm text-blue-800 font-medium">
                          {tournamentTeamSelections[tournament.id]?.length || 0} team
                          {tournamentTeamSelections[tournament.id]?.length !== 1 ? "s" : ""}{" "}
                          pre-assigned
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">
                      ${tournament.registrationFee}
                    </div>
                    <div className="text-sm text-gray-500">per team</div>
                    {isSelected && (
                      <div className="text-sm font-medium text-blue-600">
                        $
                        {(tournamentTeamSelections[tournament.id]?.length || 0) *
                          tournament.registrationFee}{" "}
                        total
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            Done Selecting
          </button>
        </div>
      </div>
    </div>
  );
}
