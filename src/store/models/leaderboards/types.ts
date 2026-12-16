import { Gamemode } from "../common/enums";
import { ScoreSet } from "../profiles/enums";
import type { OsuUser, ScoreFilter } from "../profiles/types";
import { LeaderboardAccessType } from "./enums";

export interface Leaderboard {
    id: number;
    gamemode: Gamemode;
    scoreSet: ScoreSet;
    accessType: LeaderboardAccessType;
    slug: string;
    name: string;
    description: string;
    iconUrl: string;
    allowPastScores: boolean;
    memberCount: number | null;
    archived: boolean;
    calculatorEngine: string;
    primaryPerformanceValue: string;
    customColours: Record<string, string>;
    scoreFilter: ScoreFilter | null;
    scoreFilterId: number;
    owner: OsuUser | null;
    ownerId: number | null;
    creationTime: Date;
    isEvent: boolean;
}

export interface Membership {
    id: number;
    pp: number;
    scoreCount: number;
    rank: number;
    leaderboard: Leaderboard | null;
    leaderboardId: number;
    osuUser: OsuUser | null;
    osuUserId: number;
    joinDate: Date;
}

export interface Invite {
    id: number;
    message: string;
    leaderboard: Leaderboard | null;
    leaderboardId: number;
    osuUser: OsuUser | null;
    osuUserId: number;
    inviteDate: Date;
}
