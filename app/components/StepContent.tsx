import { Tournament, TournamentTeam, Team } from "../types";
import { getEligibleTeams, getTournamentsWithoutTeams } from "../utils/tournamentUtils";
import TournamentList from "./TournamentList";
import TournamentCalendar from "./TournamentCalendar";
import TeamAssignment from "./TeamAssignment";
import FinalReview from "./FinalReview";

interface StepContentProps {
  currentStep: number;
  calendarView: boolean;
  selectedTournaments: string[];
  tournamentTeamSelections: Record<string, TournamentTeam[]>;
  tournaments: Tournament[];
  lastSeasonTournaments: Record<string, { teams: string[]; results: Record<string, string> }>;
  myTeams: Record<string, Team>;
  viewByTeam: boolean;
  currentMonth: Date;
  onTournamentSelect: (tournamentId: string) => void;
  onCalendarViewChange: (calendarView: boolean) => void;
  onNavigateMonth: (direction: number) => void;
  onDateClick: (day: { date: Date; tournaments: Tournament[]; isCurrentMonth: boolean }) => void;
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
  onViewByTeamChange: (viewByTeam: boolean) => void;
  onSubmitRegistration: () => void;
  onGoBack: () => void;
}

export default function StepContent({
  currentStep,
  calendarView,
  selectedTournaments,
  tournamentTeamSelections,
  tournaments,
  lastSeasonTournaments,
  myTeams,
  viewByTeam,
  currentMonth,
  onTournamentSelect,
  onCalendarViewChange,
  onNavigateMonth,
  onDateClick,
  onTeamSelect,
  onUpdateTeamSelection,
  onRemoveTeamFromTournament,
  onSelectAllTeamsForTournament,
  onClearAllTeamsForTournament,
  onViewByTeamChange,
  onSubmitRegistration,
  onGoBack,
}: StepContentProps) {
  if (currentStep === 1) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Select Perfect Game Tournaments</h2>
            <p className="text-gray-600">Choose tournaments for fast multi-team registration.</p>
          </div>

          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => onCalendarViewChange(false)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                !calendarView
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <i className="ri-list-check mr-2"></i>
              List View
            </button>
            <button
              onClick={() => onCalendarViewChange(true)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                calendarView
                  ? "bg-white text-blue-600 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <i className="ri-calendar-line mr-2"></i>
              Calendar View
            </button>
          </div>
        </div>

        {!calendarView ? (
          <TournamentList
            tournaments={tournaments}
            selectedTournaments={selectedTournaments}
            tournamentTeamSelections={tournamentTeamSelections}
            lastSeasonTournaments={lastSeasonTournaments}
            myTeams={myTeams}
            onTournamentSelect={onTournamentSelect}
          />
        ) : (
          <TournamentCalendar
            currentMonth={currentMonth}
            tournaments={tournaments}
            selectedTournaments={selectedTournaments}
            tournamentTeamSelections={tournamentTeamSelections}
            myTeams={myTeams}
            onNavigateMonth={onNavigateMonth}
            onDateClick={onDateClick}
            onTournamentSelect={onTournamentSelect}
          />
        )}
      </div>
    );
  }

  if (currentStep === 2) {
    return (
      <TeamAssignment
        selectedTournaments={selectedTournaments}
        tournamentTeamSelections={tournamentTeamSelections}
        tournaments={tournaments}
        myTeams={myTeams}
        onTeamSelect={onTeamSelect}
        onUpdateTeamSelection={onUpdateTeamSelection}
        onRemoveTeamFromTournament={onRemoveTeamFromTournament}
        onSelectAllTeamsForTournament={onSelectAllTeamsForTournament}
        onClearAllTeamsForTournament={onClearAllTeamsForTournament}
      />
    );
  }

  if (currentStep === 3) {
    return (
      <FinalReview
        selectedTournaments={selectedTournaments}
        tournamentTeamSelections={tournamentTeamSelections}
        tournaments={tournaments}
        myTeams={myTeams}
        viewByTeam={viewByTeam}
        onViewByTeamChange={onViewByTeamChange}
        onSubmitRegistration={onSubmitRegistration}
        onGoBack={onGoBack}
      />
    );
  }

  return null;
}
