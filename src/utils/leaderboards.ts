import { LeaderboardAccessType } from "../store/models/leaderboards/enums";
import type { Leaderboard } from "../store/models/leaderboards/types";
import { formatGamemodeNameShort } from "./formatting";

export function leaderboardPath(leaderboard: Leaderboard, suffix = ""): string {
    const leaderboardType =
        leaderboard.accessType === LeaderboardAccessType.Global ? "global" : "community";

    return `/leaderboards/${leaderboardType}/${formatGamemodeNameShort(
        leaderboard.gamemode,
    )}/${leaderboard.slug}${suffix}`;
}
