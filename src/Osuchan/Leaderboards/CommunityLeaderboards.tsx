import type { Leaderboard } from "../../store/models/leaderboards/types";
import { UnstyledLink, CommunityLeaderboardRow } from "../../components";
import { leaderboardPath } from "../../utils/leaderboards";
import { observer } from "mobx-react-lite";

const CommunityLeaderboards = observer((props: CommunityLeaderboardsProps) => (
    <>
        {props.leaderboards.map((leaderboard, i) => (
            <UnstyledLink key={i} to={leaderboardPath(leaderboard)}>
                <CommunityLeaderboardRow leaderboard={leaderboard} />
            </UnstyledLink>
        ))}
    </>
));

interface CommunityLeaderboardsProps {
    leaderboards: Leaderboard[];
}

export default CommunityLeaderboards;
