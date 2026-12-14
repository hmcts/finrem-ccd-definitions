import {
  describeReviewOrderResponseManageTaskTests,
  describeReviewOrderResponseTests
} from '../review_order_response.common.ts';
import { ctscTeamLeader } from './review_order_response_ctsc_team_leader.scenario.ts';

describeReviewOrderResponseTests(ctscTeamLeader);
describeReviewOrderResponseManageTaskTests(ctscTeamLeader);
