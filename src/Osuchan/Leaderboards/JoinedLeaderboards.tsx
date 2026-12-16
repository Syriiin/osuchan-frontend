import type { Membership } from "../../store/models/leaderboards/types";
import { UnstyledLink, CommunityLeaderboardRow } from "../../components";
import { leaderboardPath } from "../../utils/leaderboards";
import { observer } from "mobx-react-lite";

const JoinedLeaderboards = observer((props: JoinedLeaderboardsProps) => (
    <>
        {props.memberships.map((membership, i) => (
            <UnstyledLink key={i} to={leaderboardPath(membership.leaderboard!)}>
                <CommunityLeaderboardRow
                    leaderboard={membership.leaderboard!}
                    membership={membership}
                />
            </UnstyledLink>
        ))}
    </>
));

interface JoinedLeaderboardsProps {
    memberships: Membership[];
}

export default JoinedLeaderboards;
