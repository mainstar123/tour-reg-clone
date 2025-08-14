import { Tournament, TournamentTeam, Team } from "../types";
import { myTeams } from "../data/constants";

export const getEligibleTeams = (tournament: Tournament): string[] => {
  return Object.keys(myTeams).filter((teamKey) => {
    const ageGroup = teamKey.includes("17U") ? "17U" : teamKey.includes("15U") ? "15U" : "13U";
    return tournament.ageGroups.includes(ageGroup);
  });
};

export const getClassificationsForTeam = (teamKey: string, tournament: Tournament): string[] => {
  if (teamKey.includes("17U") || teamKey.includes("15U")) {
    return [];
  }

  if (teamKey.includes("AAA")) {
    return tournament.classifications.filter((c) => ["Majors", "Open", "AAA"].includes(c));
  } else if (teamKey.includes("MAJORS")) {
    return tournament.classifications.filter((c) => ["Majors", "Open"].includes(c));
  } else if (teamKey.includes("AA")) {
    return tournament.classifications.filter((c) => ["Open", "AAA", "AA", "A"].includes(c));
  }
  return tournament.classifications;
};

export const isTeamInTournament = (
  tournamentId: string,
  teamKey: string,
  tournamentTeamSelections: Record<string, TournamentTeam[]>
): boolean => {
  const teams = tournamentTeamSelections[tournamentId] || [];
  return teams.some((t) => t.team === teamKey);
};

export const getTournamentDate = (tournamentId: string, tournaments: Tournament[]): Date => {
  const tournament = tournaments.find((t) => t.id === tournamentId);
  if (!tournament) return new Date();

  const dateStr = tournament.dates;
  const monthYear = dateStr.split(" ")[0] + " " + dateStr.split(", ")[1];
  const day = dateStr.split(" ")[1].split("-")[0];
  return new Date(
    `${monthYear
      .replace("April", "Apr")
      .replace("September", "Sep")
      .replace("November", "Nov")} ${day}`
  );
};

export const parseTournamentDates = (dateString: string): Date[] => {
  const parts = dateString.split(", ");
  const year = parseInt(parts[1]);
  const monthDayPart = parts[0];

  const monthNames: Record<string, number> = {
    March: 2,
    April: 3,
    May: 4,
    June: 5,
    July: 6,
    August: 7,
    September: 8,
    October: 9,
    November: 10,
  };

  for (const [monthName, monthIndex] of Object.entries(monthNames)) {
    if (monthDayPart.includes(monthName)) {
      const dayPart = monthDayPart.replace(monthName + " ", "");
      const startDay = parseInt(dayPart.split("-")[0]);
      const endDay = parseInt(dayPart.split("-")[1]);

      const dates = [];
      for (let day = startDay; day <= endDay; day++) {
        dates.push(new Date(year, monthIndex, day));
      }
      return dates;
    }
  }
  return [];
};

export const generateCalendarDays = (
  month: Date,
  tournaments: Tournament[]
): Array<{ date: Date; tournaments: Tournament[]; isCurrentMonth: boolean }> => {
  const year = month.getFullYear();
  const monthIndex = month.getMonth();

  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  const startDate = new Date(firstDay);
  startDate.setDate(startDate.getDate() - firstDay.getDay());
  const currentDate = new Date(startDate);

  const days: Array<{ date: Date; tournaments: Tournament[]; isCurrentMonth: boolean }> = [];
  for (let i = 0; i < 42; i++) {
    const dayTournaments = tournaments.filter((tournament) => {
      const tournamentDates = parseTournamentDates(tournament.dates);
      return tournamentDates.some(
        (tDate) =>
          tDate.getDate() === currentDate.getDate() &&
          tDate.getMonth() === currentDate.getMonth() &&
          tDate.getFullYear() === currentDate.getFullYear()
      );
    });

    days.push({
      date: new Date(currentDate),
      tournaments: dayTournaments,
      isCurrentMonth: currentDate.getMonth() === monthIndex,
    });

    currentDate.setDate(currentDate.getDate() + 1);
  }

  return days;
};

export const getMonthName = (date: Date): string => {
  return date.toLocaleDateString("en-US", { month: "long", year: "numeric" });
};

export const getTotalFees = (
  selectedTournaments: string[],
  tournamentTeamSelections: Record<string, TournamentTeam[]>,
  tournaments: Tournament[]
): number => {
  return selectedTournaments.reduce((total, tournamentId) => {
    const tournament = tournaments.find((t) => t.id === tournamentId);
    const teams = tournamentTeamSelections[tournamentId] || [];
    return total + teams.length * (tournament?.registrationFee || 0);
  }, 0);
};

export const getTotalTeamCount = (
  selectedTournaments: string[],
  tournamentTeamSelections: Record<string, TournamentTeam[]>
): number => {
  return selectedTournaments.reduce((total, tournamentId) => {
    const teams = tournamentTeamSelections[tournamentId] || [];
    return total + teams.length;
  }, 0);
};

export const getTournamentsWithoutTeams = (
  selectedTournaments: string[],
  tournamentTeamSelections: Record<string, TournamentTeam[]>
): string[] => {
  return selectedTournaments.filter((id) => {
    const teams = tournamentTeamSelections[id] || [];
    return teams.length === 0;
  });
};

export const getTeamTournaments = (
  selectedTournaments: string[],
  tournamentTeamSelections: Record<string, TournamentTeam[]>,
  tournaments: Tournament[],
  myTeams: Record<string, Team>
) => {
  const teamTournaments: {
    [key: string]: { tournamentId: string; tournament: Tournament; team: TournamentTeam }[];
  } = {};

  Object.keys(myTeams).forEach((teamKey) => {
    teamTournaments[teamKey] = [];
  });

  selectedTournaments.forEach((tournamentId) => {
    const tournament = tournaments.find((t) => t.id === tournamentId);
    const assignedTeams = tournamentTeamSelections[tournamentId] || [];

    assignedTeams.forEach((team) => {
      if (!teamTournaments[team.team]) {
        teamTournaments[team.team] = [];
      }
      teamTournaments[team.team].push({
        tournamentId,
        tournament: tournament!,
        team,
      });
    });
  });

  Object.keys(teamTournaments).forEach((teamKey) => {
    teamTournaments[teamKey].sort((a, b) => {
      const dateA = getTournamentDate(a.tournamentId, tournaments);
      const dateB = getTournamentDate(b.tournamentId, tournaments);
      return dateA.getTime() - dateB.getTime();
    });
  });

  return teamTournaments;
};
