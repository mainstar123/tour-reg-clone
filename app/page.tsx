"use client";

import { useRouter } from "next/navigation";
import { useTournamentRegistration } from "./hooks/useTournamentRegistration";
import { coachInfo } from "./data/constants";
import Header from "./components/Header";
import WelcomeSection from "./components/WelcomeSection";
import ActionButtons from "./components/ActionButtons";
import RegistrationTracker from "./components/RegistrationTracker";
import StepIndicator from "./components/StepIndicator";
import StepContent from "./components/StepContent";
import NavigationButtons from "./components/NavigationButtons";
import TournamentModal from "./components/TournamentModal";

export default function TournamentRegistration() {
  const router = useRouter();
  const {
    // State
    currentStep,
    selectedTournaments,
    tournamentTeamSelections,
    viewByTeam,
    setViewByTeam,
    calendarView,
    setCalendarView,
    currentMonth,
    showTournamentModal,
    setShowTournamentModal,
    selectedDateTournaments,
    selectedDate,

    // Actions
    handleTournamentSelect,
    handleSmartSeasonPlanner,
    handleQuickRepeat,
    handleEliteTrack,
    handleTeamSelect,
    updateTeamSelection,
    removeTeamFromTournament,
    removeTeamFromTracker,
    selectAllTeamsForTournament,
    clearAllTeamsForTournament,
    canProceed,
    nextStep,
    prevStep,
    navigateMonth,
    handleDateClick,
    handleModalTournamentSelect,
    clearAllSelections,

    // Data
    tournaments,
    lastSeasonTournaments,
    myTeams,
  } = useTournamentRegistration();

  const handleSubmitRegistration = () => {
    router.push("/payment-success");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-8">
        <WelcomeSection
          coachInfo={coachInfo}
          selectedTournaments={selectedTournaments}
          tournamentTeamSelections={tournamentTeamSelections}
          tournaments={tournaments}
        />

        <ActionButtons
          onSmartSeasonPlanner={handleSmartSeasonPlanner}
          onQuickRepeat={handleQuickRepeat}
          onClearAll={clearAllSelections}
          hasSelectedTournaments={selectedTournaments.length > 0}
        />

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <RegistrationTracker
              selectedTournaments={selectedTournaments}
              tournamentTeamSelections={tournamentTeamSelections}
              tournaments={tournaments}
              myTeams={myTeams}
              onRemoveTeam={removeTeamFromTracker}
            />
          </div>

          <div className="lg:col-span-3">
            <StepIndicator currentStep={currentStep} />

            <div className="bg-white rounded-lg shadow-lg p-8">
              <StepContent
                currentStep={currentStep}
                calendarView={calendarView}
                selectedTournaments={selectedTournaments}
                tournamentTeamSelections={tournamentTeamSelections}
                tournaments={tournaments}
                lastSeasonTournaments={lastSeasonTournaments}
                myTeams={myTeams}
                viewByTeam={viewByTeam}
                currentMonth={currentMonth}
                onTournamentSelect={handleTournamentSelect}
                onCalendarViewChange={setCalendarView}
                onNavigateMonth={navigateMonth}
                onDateClick={handleDateClick}
                onTeamSelect={handleTeamSelect}
                onUpdateTeamSelection={updateTeamSelection}
                onRemoveTeamFromTournament={removeTeamFromTournament}
                onSelectAllTeamsForTournament={selectAllTeamsForTournament}
                onClearAllTeamsForTournament={clearAllTeamsForTournament}
                onViewByTeamChange={setViewByTeam}
                onSubmitRegistration={handleSubmitRegistration}
                onGoBack={() => prevStep()}
              />

              <NavigationButtons
                currentStep={currentStep}
                canProceed={canProceed()}
                onPrevious={prevStep}
                onNext={nextStep}
              />
            </div>
          </div>
        </div>
      </div>

      <TournamentModal
        isOpen={showTournamentModal}
        selectedDate={selectedDate}
        selectedDateTournaments={selectedDateTournaments}
        selectedTournaments={selectedTournaments}
        tournamentTeamSelections={tournamentTeamSelections}
        myTeams={myTeams}
        onClose={() => setShowTournamentModal(false)}
        onTournamentSelect={handleModalTournamentSelect}
      />
    </div>
  );
}
