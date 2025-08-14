export interface Tournament {
  id: string;
  name: string;
  location: string;
  dates: string;
  ageGroups: string[];
  classifications: string[];
  registrationFee: number;
}

export interface Team {
  name: string;
  coachName: string;
  coachEmail: string;
  coachPhone: string;
  players: Player[];
}

export interface Player {
  name: string;
  age: number;
  position: string;
}

export interface TournamentTeam {
  team: string;
  ageGroup: string;
  classification: string;
}

export interface CalendarDay {
  date: Date;
  tournaments: Tournament[];
  isCurrentMonth: boolean;
}

export interface CoachInfo {
  name: string;
  email: string;
  phone: string;
}

export interface LastSeasonTournament {
  teams: string[];
  results: Record<string, string>;
}

export interface RegistrationSummary {
  tournamentId: string;
  tournamentName: string;
  teams: Array<{
    name: string;
    ageGroup: string;
    classification?: string;
  }>;
  fee: number;
}
