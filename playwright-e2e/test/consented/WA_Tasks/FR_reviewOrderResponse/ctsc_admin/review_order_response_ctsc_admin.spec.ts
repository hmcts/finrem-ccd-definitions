import {
  describeReviewOrderResponseManageTaskTests,
  describeReviewOrderResponseTests
} from '../review_order_response.common.ts';
import { ctscAdmin } from './review_order_response_ctsc_admin.scenario.ts';

describeReviewOrderResponseTests(ctscAdmin);
describeReviewOrderResponseManageTaskTests(ctscAdmin);
