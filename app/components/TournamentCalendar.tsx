import { Tournament, Team } from "../types";
import { generateCalendarDays, getEligibleTeams, getMonthName } from "../utils/tournamentUtils";
import SelectedTournamentsSummary from "./SelectedTournamentsSummary";

interface TournamentCalendarProps {
  currentMonth: Date;
  tournaments: Tournament[];
  selectedTournaments: string[];
  tournamentTeamSelections: Record<
    string,
    Array<{ team: string; ageGroup: string; classification: string }>
  >;
  myTeams: Record<string, Team>;
  onNavigateMonth: (direction: number) => void;
  onDateClick: (day: { date: Date; tournaments: Tournament[]; isCurrentMonth: boolean }) => void;
  onTournamentSelect: (tournamentId: string) => void;
}

export default function TournamentCalendar({
  currentMonth,
  tournaments,
  selectedTournaments,
  tournamentTeamSelections,
  myTeams,
  onNavigateMonth,
  onDateClick,
  onTournamentSelect,
}: TournamentCalendarProps) {
  const calendarDays = generateCalendarDays(currentMonth, tournaments);

  return (
    <div className="space-y-6">
      {/* Calendar Header */}
      <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
        <button
          onClick={() => onNavigateMonth(-1)}
          className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-100 rounded cursor-pointer"
        >
          <i className="ri-arrow-left-line"></i>
        </button>

        <h3 className="text-lg font-semibold text-blue-900">{getMonthName(currentMonth)}</h3>

        <button
          onClick={() => onNavigateMonth(1)}
          className="w-8 h-8 flex items-center justify-center text-blue-600 hover:bg-blue-100 rounded cursor-pointer"
        >
          <i className="ri-arrow-right-line"></i>
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white border rounded-lg overflow-hidden">
        {/* Days of Week Header */}
        <div className="grid grid-cols-7 bg-gray-100">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="p-3 text-center text-sm font-medium text-gray-700 border-r border-gray-200 last:border-r-0"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7">
          {calendarDays.map((day, index) => {
            const hasEligibleTournaments = day.tournaments.some((tournament) => {
              const eligibleTeams = getEligibleTeams(tournament);
              return eligibleTeams.length > 0;
            });

            const selectedTournamentsOnDay = day.tournaments.filter((t) =>
              selectedTournaments.includes(t.id)
            );

            return (
              <div
                key={index}
                className={`min-h-24 p-2 border-r border-b border-gray-200 last:border-r-0 ${
                  !day.isCurrentMonth ? "bg-gray-50 text-gray-400" : "bg-white"
                } ${
                  hasEligibleTournaments
                    ? "cursor-pointer hover:bg-blue-50 transition-colors"
                    : day.tournaments.length === 0
                    ? "cursor-pointer hover:bg-gray-50 transition-colors"
                    : ""
                }`}
                onClick={() => onDateClick(day)}
              >
                <div className="flex items-center justify-between mb-1">
                  <span
                    className={`text-sm font-medium ${
                      !day.isCurrentMonth ? "text-gray-400" : "text-gray-900"
                    }`}
                  >
                    {day.date.getDate()}
                  </span>
                  {hasEligibleTournaments && (
                    <div className="w-5 h-5 flex items-center justify-center">
                      <i className="ri-trophy-line text-blue-500 text-sm"></i>
                    </div>
                  )}
                </div>

                {day.tournaments.length > 0 && (
                  <div className="space-y-1">
                    {day.tournaments.slice(0, 2).map((tournament) => {
                      const isSelected = selectedTournaments.includes(tournament.id);
                      const eligibleTeams = getEligibleTeams(tournament);

                      return (
                        <div
                          key={tournament.id}
                          className={`text-xs px-2 py-1 rounded truncate ${
                            isSelected
                              ? "bg-blue-600 text-white"
                              : eligibleTeams.length > 0
                              ? "bg-green-100 text-green-800 hover:bg-green-200"
                              : "bg-gray-100 text-gray-500"
                          }`}
                          title={tournament.name}
                        >
                          {tournament.name.replace("Perfect Game ", "PG ").substring(0, 12)}...
                        </div>
                      );
                    })}
                    {day.tournaments.length > 2 && (
                      <div className="text-xs text-blue-600 font-medium">
                        +{day.tournaments.length - 2} more
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Calendar Legend */}
      <div className="flex items-center justify-center space-x-6 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
          <span className="text-gray-600">Available Tournaments</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-600 rounded mr-2"></div>
          <span className="text-gray-600">Selected Tournaments</span>
        </div>
        <div className="flex items-center">
          <i className="ri-trophy-line text-blue-500 mr-2"></i>
          <span className="text-gray-600">Click dates with tournaments to add</span>
        </div>
      </div>

      {/* Selected Tournaments Summary */}
      <SelectedTournamentsSummary
        selectedTournaments={selectedTournaments}
        tournamentTeamSelections={tournamentTeamSelections}
        tournaments={tournaments}
        onTournamentSelect={onTournamentSelect}
      />
    </div>
  );
}
