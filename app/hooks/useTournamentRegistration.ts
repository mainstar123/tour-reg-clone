import { useState } from "react";
import { Tournament, TournamentTeam } from "../types";
import { mockTournaments, lastSeasonTournaments, myTeams } from "../data/constants";
import { getEligibleTeams, getClassificationsForTeam } from "../utils/tournamentUtils";

export const useTournamentRegistration = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTournaments, setSelectedTournaments] = useState<string[]>([]);
  const [tournamentTeamSelections, setTournamentTeamSelections] = useState<
    Record<string, TournamentTeam[]>
  >({});
  const [viewByTeam, setViewByTeam] = useState(false);
  const [calendarView, setCalendarView] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 2)); // March 2024
  const [showTournamentModal, setShowTournamentModal] = useState(false);
  const [selectedDateTournaments, setSelectedDateTournaments] = useState<Tournament[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleTournamentSelect = (tournamentId: string) => {
    if (selectedTournaments.includes(tournamentId)) {
      setSelectedTournaments(selectedTournaments.filter((id) => id !== tournamentId));
      const newSelections = { ...tournamentTeamSelections };
      delete newSelections[tournamentId];
      setTournamentTeamSelections(newSelections);
    } else {
      setSelectedTournaments([...selectedTournaments, tournamentId]);
      setTournamentTeamSelections({
        ...tournamentTeamSelections,
        [tournamentId]: [],
      });
    }
  };

  const handleSmartSeasonPlanner = () => {
    const suggestedTournaments = [];
    const teamSelections: { [key: string]: TournamentTeam[] } = {};

    // FOR 14U AND UNDER TEAMS (15U, 13U-AAA, 13U-MAJORS, 13U-AA)
    // March tournaments - 3 tournaments (1st, 2nd, 3rd)
    // Tournament 1: Perfect Game Spring Kickoff (March 2-3)
    suggestedTournaments.push("1");
    teamSelections["1"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 2: Perfect Game March Madness (March 9-10)
    suggestedTournaments.push("2");
    teamSelections["2"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 3: Perfect Game Spring Training Classic (March 16-17)
    suggestedTournaments.push("3");
    teamSelections["3"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // April tournaments - 3 tournaments (6th, 13th, 20th)
    // Tournament 6: Perfect Game April Elite (April 6-7)
    suggestedTournaments.push("6");
    teamSelections["6"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 7: Perfect Game Spring Championship (April 13-14)
    suggestedTournaments.push("7");
    teamSelections["7"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 8: Perfect Game Easter Classic (April 20-21)
    suggestedTournaments.push("8");
    teamSelections["8"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // May tournaments - 3 tournaments (4th, 11th, 18th)
    // Tournament 10: Perfect Game May Day Classic (May 4-5)
    suggestedTournaments.push("10");
    teamSelections["10"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 11: Perfect Game Spring Elite Series (May 11-12)
    suggestedTournaments.push("11");
    teamSelections["11"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 12: Perfect Game Memorial Day Tournament (May 18-19)
    suggestedTournaments.push("12");
    teamSelections["12"] = [
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // FOR 15U AND OLDER TEAMS (17U and 15U)
    // Memorial Day Weekend - Starting tournaments
    // Tournament 13: Perfect Game Memorial Weekend Classic (May 25-26)
    suggestedTournaments.push("13");
    teamSelections["13"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Summer Season - 8 tournaments ending before August for 15U+ teams
    // June tournaments
    // Tournament 14: Perfect Game June Kickoff (June 1-2)
    suggestedTournaments.push("14");
    teamSelections["14"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 15: Perfect Game Summer Elite Series (June 8-9)
    suggestedTournaments.push("15");
    teamSelections["15"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 16: Perfect Game Mid-Summer Classic (June 15-16)
    suggestedTournaments.push("16");
    teamSelections["16"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 17: Perfect Game Summer Showcase (June 22-23)
    suggestedTournaments.push("17");
    teamSelections["17"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 18: Perfect Game June Championship (June 29-30)
    suggestedTournaments.push("18");
    teamSelections["18"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // July tournaments - WWBA Championships and additional tournaments
    // Tournament 19: Perfect Game 4th of July Classic (July 6-7)
    suggestedTournaments.push("19");
    teamSelections["19"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 21: Perfect Game Mid-Season Showcase (July 20-21) - WWBA Championships
    suggestedTournaments.push("21");
    teamSelections["21"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Tournament 22: Perfect Game July Elite (July 27-28)
    suggestedTournaments.push("22");
    teamSelections["22"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
    ];

    // Fall tournaments - 6 tournaments for 15U+ teams
    // September - 2 tournaments (7th, 14th)
    // Tournament 28: Perfect Game Labor Day Classic (September 7-8)
    suggestedTournaments.push("28");
    teamSelections["28"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 29: Perfect Game Fall Kickoff (September 14-15)
    suggestedTournaments.push("29");
    teamSelections["29"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // October - 3 tournaments (5th, 12th, 19th)
    // Tournament 32: Perfect Game October Elite (October 5-6)
    suggestedTournaments.push("32");
    teamSelections["32"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 33: Perfect Game Columbus Day Tournament (October 12-13)
    suggestedTournaments.push("33");
    teamSelections["33"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // Tournament 34: Perfect Game Fall Championship (October 19-20)
    suggestedTournaments.push("34");
    teamSelections["34"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    // November - 1 tournament (9th)
    // Tournament 37: Perfect Game Veterans Day Tournament (November 9-10)
    suggestedTournaments.push("37");
    teamSelections["37"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
      { team: "13U-AA", ageGroup: "13U", classification: "AA" },
    ];

    setSelectedTournaments(suggestedTournaments);
    setTournamentTeamSelections(teamSelections);
  };

  const handleQuickRepeat = () => {
    const repeatTournaments = Object.keys(lastSeasonTournaments);
    const teamSelections: { [key: string]: TournamentTeam[] } = {};

    repeatTournaments.forEach((tournamentId) => {
      const lastSeasonData =
        lastSeasonTournaments[tournamentId as keyof typeof lastSeasonTournaments];
      teamSelections[tournamentId] = lastSeasonData.teams.map((teamKey) => ({
        team: teamKey,
        ageGroup: teamKey.includes("17U") ? "17U" : teamKey.includes("15U") ? "15U" : "13U",
        classification:
          teamKey.includes("17U") || teamKey.includes("15U")
            ? ""
            : teamKey.includes("MAJORS")
            ? "Majors"
            : teamKey.includes("AAA")
            ? "AAA"
            : "AA",
      }));
    });

    setSelectedTournaments(repeatTournaments);
    setTournamentTeamSelections(teamSelections);
  };

  const handleEliteTrack = () => {
    const eliteTournaments = ["2", "5"]; // Summer Elite Series + National Championship
    const teamSelections: { [key: string]: TournamentTeam[] } = {};

    teamSelections["2"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "15U", ageGroup: "15U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
    ];

    teamSelections["5"] = [
      { team: "17U", ageGroup: "17U", classification: "" },
      { team: "13U-AAA", ageGroup: "13U", classification: "AAA" },
      { team: "13U-MAJORS", ageGroup: "13U", classification: "Majors" },
    ];

    setSelectedTournaments(eliteTournaments);
    setTournamentTeamSelections(teamSelections);
  };

  const handleTeamSelect = (tournamentId: string, teamKey: string, tournament: Tournament) => {
    const currentTeams = tournamentTeamSelections[tournamentId] || [];

    const existingTeamIndex = currentTeams.findIndex((t) => t.team === teamKey);

    if (existingTeamIndex >= 0) {
      const updatedTeams = currentTeams.filter((_, index) => index !== existingTeamIndex);
      setTournamentTeamSelections({
        ...tournamentTeamSelections,
        [tournamentId]: updatedTeams,
      });
    } else {
      const ageGroup = teamKey.includes("17U") ? "17U" : teamKey.includes("15U") ? "15U" : "13U";

      let classification = "";
      if (teamKey.includes("13U")) {
        if (teamKey.includes("MAJORS")) {
          classification = tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || "";
        } else if (teamKey.includes("AAA")) {
          classification = tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || "";
        } else if (teamKey.includes("AA")) {
          classification = tournament.classifications.includes("AA")
            ? "AA"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("A")
            ? "A"
            : tournament.classifications[0] || "";
        }
      }

      const newTeam: TournamentTeam = {
        team: teamKey,
        ageGroup: ageGroup,
        classification: classification,
      };

      setTournamentTeamSelections({
        ...tournamentTeamSelections,
        [tournamentId]: [...currentTeams, newTeam],
      });
    }
  };

  const updateTeamSelection = (
    tournamentId: string,
    teamIndex: number,
    field: string,
    value: string
  ) => {
    const currentTeams = [...(tournamentTeamSelections[tournamentId] || [])];
    currentTeams[teamIndex] = {
      ...currentTeams[teamIndex],
      [field]: value,
    };

    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournamentId]: currentTeams,
    });
  };

  const removeTeamFromTournament = (tournamentId: string, teamIndex: number) => {
    const currentTeams = tournamentTeamSelections[tournamentId] || [];
    const updatedTeams = currentTeams.filter((_, index) => index !== teamIndex);

    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournamentId]: updatedTeams,
    });
  };

  const removeTeamFromTracker = (tournamentId: string, teamToRemove: string) => {
    const currentTeams = tournamentTeamSelections[tournamentId] || [];
    const updatedTeams = currentTeams.filter((team) => team.team !== teamToRemove);

    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournamentId]: updatedTeams,
    });
  };

  const selectAllTeamsForTournament = (tournamentId: string, tournament: Tournament) => {
    const eligibleTeams = getEligibleTeams(tournament);
    const currentTeams = tournamentTeamSelections[tournamentId] || [];

    const newTeams = eligibleTeams.map((teamKey) => {
      const ageGroup = teamKey.includes("17U") ? "17U" : teamKey.includes("15U") ? "15U" : "13U";

      let classification = "";
      if (teamKey.includes("13U")) {
        if (teamKey.includes("MAJORS")) {
          classification = tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || "";
        } else if (teamKey.includes("AAA")) {
          classification = tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || "";
        } else if (teamKey.includes("AA")) {
          classification = tournament.classifications.includes("AA")
            ? "AA"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("A")
            ? "A"
            : tournament.classifications[0] || "";
        }
      }

      return {
        team: teamKey,
        ageGroup: ageGroup,
        classification: classification,
      };
    });

    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournamentId]: newTeams,
    });
  };

  const clearAllTeamsForTournament = (tournamentId: string) => {
    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournamentId]: [],
    });
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return selectedTournaments.length > 0;
      case 2:
        return selectedTournaments.length > 0;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (canProceed() && currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const navigateMonth = (direction: number) => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + direction));
  };

  const handleDateClick = (day: {
    date: Date;
    tournaments: Tournament[];
    isCurrentMonth: boolean;
  }) => {
    if (day.tournaments.length > 0) {
      const eligibleTournaments = day.tournaments.filter((tournament) => {
        const eligibleTeams = getEligibleTeams(tournament);
        return eligibleTeams.length > 0;
      });

      if (eligibleTournaments.length > 0) {
        setSelectedDateTournaments(eligibleTournaments);
        setSelectedDate(day.date);
        setShowTournamentModal(true);
      }
    } else {
      alert(
        `No tournaments scheduled for ${day.date.toLocaleDateString("en-US", {
          weekday: "long",
          month: "long",
          day: "numeric",
          year: "numeric",
        })}`
      );
    }
  };

  const handleModalTournamentSelect = (tournament: Tournament) => {
    handleTournamentSelect(tournament.id);

    const eligibleTeams = getEligibleTeams(tournament);
    const newTeamSelections = eligibleTeams.map((teamKey) => ({
      team: teamKey,
      ageGroup: teamKey.includes("17U") ? "17U" : teamKey.includes("15U") ? "15U" : "13U",
      classification:
        teamKey.includes("17U") || teamKey.includes("15U")
          ? ""
          : teamKey.includes("MAJORS")
          ? tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || ""
          : teamKey.includes("AAA")
          ? tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("Majors")
            ? "Majors"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications[0] || ""
          : teamKey.includes("AA")
          ? tournament.classifications.includes("AA")
            ? "AA"
            : tournament.classifications.includes("Open")
            ? "Open"
            : tournament.classifications.includes("AAA")
            ? "AAA"
            : tournament.classifications.includes("A")
            ? "A"
            : tournament.classifications[0] || ""
          : "",
    }));

    setTournamentTeamSelections({
      ...tournamentTeamSelections,
      [tournament.id]: [...(tournamentTeamSelections[tournament.id] || []), ...newTeamSelections],
    });
  };

  const clearAllSelections = () => {
    setSelectedTournaments([]);
    setTournamentTeamSelections({});
  };

  return {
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
    tournaments: mockTournaments,
    lastSeasonTournaments,
    myTeams,
  };
};
