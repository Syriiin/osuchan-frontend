import { Gamemode } from "../store/models/common/enums";
import { LeaderboardAccessType } from "../store/models/leaderboards/enums";
import type { Leaderboard } from "../store/models/leaderboards/types";
import { ScoreSet } from "../store/models/profiles/enums";
import { leaderboardPath } from "./leaderboards";

const leaderboard: Leaderboard = {
    id: 123,
    gamemode: Gamemode.Standard,
    scoreSet: ScoreSet.Normal,
    accessType: LeaderboardAccessType.Public,
    slug: "my-leaderboard-a1b2c3",
    name: "My Leaderboard",
    description: "",
    iconUrl: "",
    allowPastScores: true,
    memberCount: 1,
    archived: false,
    calculatorEngine: "osu.Game.Rulesets.Osu",
    primaryPerformanceValue: "total",
    customColours: {},
    scoreFilter: null,
    scoreFilterId: 0,
    owner: null,
    ownerId: null,
    creationTime: new Date(0),
    isEvent: false,
};

describe("leaderboardPath", () => {
    test("uses the slug", () => {
        expect(leaderboardPath(leaderboard)).toBe(
            "/leaderboards/community/osu/my-leaderboard-a1b2c3",
        );
    });

    test("appends a suffix", () => {
        expect(leaderboardPath(leaderboard, "/members/456")).toBe(
            "/leaderboards/community/osu/my-leaderboard-a1b2c3/members/456",
        );
    });

    test("uses the global path for global leaderboards", () => {
        expect(
            leaderboardPath({
                ...leaderboard,
                accessType: LeaderboardAccessType.Global,
                gamemode: Gamemode.Mania,
                slug: "4k",
            }),
        ).toBe("/leaderboards/global/mania/4k");
    });
});
