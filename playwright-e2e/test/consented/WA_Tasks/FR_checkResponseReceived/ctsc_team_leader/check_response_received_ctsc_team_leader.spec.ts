import { describeCheckResponseReceivedTeamLeaderTests } from '../check_response_received.common.ts';
import { ctscAdmin } from '../ctsc_admin/check_response_received_ctsc_admin.scenario.ts';
import { ctscTeamLeader } from './check_response_received_ctsc_team_leader.scenario.ts';

describeCheckResponseReceivedTeamLeaderTests(ctscTeamLeader, ctscAdmin);
