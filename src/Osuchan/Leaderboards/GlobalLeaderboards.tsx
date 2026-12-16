import type { Leaderboard, Membership } from "../../store/models/leaderboards/types";
import { UnstyledLink, GlobalLeaderboardRow } from "../../components";
import { leaderboardPath } from "../../utils/leaderboards";
import { observer } from "mobx-react-lite";

const GlobalLeaderboards = observer((props: GlobalLeaderboardsProps) => (
    <>
        {props.leaderboards &&
            props.leaderboards.map((leaderboard, i) => (
                <UnstyledLink key={i} to={leaderboardPath(leaderboard)}>
                    <GlobalLeaderboardRow leaderboard={leaderboard} />
                </UnstyledLink>
            ))}
        {props.memberships &&
            props.memberships.map((membership, i) => (
                <UnstyledLink key={i} to={leaderboardPath(membership.leaderboard!)}>
                    <GlobalLeaderboardRow
                        leaderboard={membership.leaderboard!}
                        membership={membership}
                    />
                </UnstyledLink>
            ))}
    </>
));

interface GlobalLeaderboardsProps {
    leaderboards?: Leaderboard[];
    memberships?: Membership[];
}

export default GlobalLeaderboards;
