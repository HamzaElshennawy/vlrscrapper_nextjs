export interface MatchData {
    id: string;
    team1: string;
    team1Score: string;
    team2Score: string;
    team2: string;
    event: string;
    type: "result" | "live" | "Upcoming";
}

export interface PlayerStats {
    player: string;
    agent: string;
    rating: string;
    acs: string;
    kills: string;
    deaths: string;
    assists: string;
    kd: string;
    adr: string;
    hs: string;
    fk: string;
    fd: string;
}

export interface TeamStats {
    teamName: string;
    score: string;
    ct_rounds: string;
    t_rounds: string;
    ot_rounds: string;
    players: PlayerStats[];
}
