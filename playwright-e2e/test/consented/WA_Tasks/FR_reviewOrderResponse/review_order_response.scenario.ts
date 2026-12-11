import { ConsentedEvents, type CaseEvent } from '../../../../config/case-data.ts';
import type { HistoryEvent } from '../../../../pages/CaseHistoryPage.ts';
import type { AssignToJudgeDetails } from '../../../../pages/events/assign-to-judge/AssignToJudgeFromRespondToOrderPage.ts';
import {
  assignedTaskActions,
  unassignedTaskActions
} from '../../../../pages/WAtasks/TaskTypes.ts';
import { defineTaskScenario } from '../../../../pages/WAtasks/TaskScenario.ts';

export interface CompletionEventScenario {
  readonly event: CaseEvent;
  readonly nextStep: string;
  readonly expectedState: string;
}

export const reviewOrderResponse = defineTaskScenario({
  taskName: 'Review Order Response',
  taskType: 'reviewOrderResponse',
  dueInWorkingDays: 5,
  roles: {
    admin: {
      unassignedActions: unassignedTaskActions.admin,
      assignedActions: assignedTaskActions.admin
    },
    teamLeader: {
      unassignedActions: unassignedTaskActions.teamLeader,
      assignedActions: assignedTaskActions.teamLeader
    }
  }
} as const);

export const TASK_PRIORITY = 'low';
export const UNASSIGNED = 'Unassigned';
export const TASK_COMPLETED_REFRESH_ATTEMPTS = 3;
export const RESPONSE_RECEIVED_STATE = 'Response Received';
export const CONSENTED_CASE_TYPE = 'Financial Remedy Consented';

export const TASK_CREATING_EVENT: HistoryEvent = {
  event: ConsentedEvents.respondToOrder.listItem,
  author: 'App APP',
  endState: RESPONSE_RECEIVED_STATE
};

// The task's Next steps link says "Assign to Judge"; the event itself is "Assign To Judge".
export const completionEvents: readonly CompletionEventScenario[] = [
  {
    event: ConsentedEvents.assignToJudgeFromRespondToOrder,
    nextStep: 'Assign to Judge',
    expectedState: 'Awaiting Judicial Response'
  }
];

export const NEXT_STEPS = completionEvents.map(({ nextStep }) => {
  return nextStep;
});

export const ASSIGN_TO_JUDGE_PAGE_HEADING = 'Update Assign to Judge';

export const ASSIGN_TO_JUDGE_DETAILS: AssignToJudgeDetails = {
  reason: 'Resubmitted draft consent/variation order',
  judge: 'New Application',
  text: 'Amended consent order received from the applicant\'s solicitor for judicial review'
};

export const EVENT_SUMMARY = 'Response to refused order reviewed';
export const EVENT_DESCRIPTION = 'Amended consent order from the applicant\'s solicitor reviewed and referred to the judge';
