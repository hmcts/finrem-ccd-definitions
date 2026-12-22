import config from '../../../../config/config.ts';
import { ConsentedEvents } from '../../../../config/case-data.ts';
import type { HistoryEvent } from '../../../../pages/CaseHistoryPage.ts';
import {
  assignedTaskActions,
  unassignedTaskActions
} from '../../../../pages/WAtasks/TaskTypes.ts';
import { defineTaskScenario } from '../../../../pages/WAtasks/TaskScenario.ts';

export const reviewRefusedOrder = defineTaskScenario({
  taskName: 'Review Refused Order',
  taskType: 'reviewRefusedOrder',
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
export const ORDER_NOT_APPROVED_STATE = 'Consent Order Not Approved';
export const NEXT_STEPS = ['List For Hearing', 'Send Order'] as const;

// Only the Other reason is ticked, so the case stays in Consent Order Not Approved.
export const OTHER_REFUSAL_REASON = 'The parties should file updated Form E financial statements before the order is reconsidered';

export interface ReviewRefusedOrderUser {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly role: keyof typeof reviewRefusedOrder.roles;
  readonly assignedToName: string;
  readonly historyAuthor: string;
  // CTSC Team Leader repeats the CTSC Admin completion and close flows, so only CTSC Admin runs them.
  readonly completesTask: boolean;
}

export const ctscAdmin: ReviewRefusedOrderUser = {
  name: 'CTSC Admin',
  email: config.ctsc_admin.email,
  password: config.ctsc_admin.password,
  role: 'admin',
  assignedToName: 'Ctsc Admin',
  historyAuthor: 'Ctsc ADMIN',
  completesTask: true
};

export const ctscTeamLeader: ReviewRefusedOrderUser = {
  name: 'CTSC Team Leader',
  email: config.ctsc_teamleader.email,
  password: config.ctsc_teamleader.password,
  role: 'teamLeader',
  assignedToName: 'Ctsc Teamleader',
  historyAuthor: 'Ctsc TEAMLEADER',
  completesTask: false
};

export const reviewRefusedOrderUsers: readonly ReviewRefusedOrderUser[] = [ctscAdmin, ctscTeamLeader];

export const listForHearingEvent = (user: ReviewRefusedOrderUser): HistoryEvent => {
  return {
    event: ConsentedEvents.listForHearing.listItem,
    author: user.historyAuthor,
    endState: 'Ready For Hearing'
  };
};

export const sendOrderEvent = (user: ReviewRefusedOrderUser): HistoryEvent => {
  return {
    event: ConsentedEvents.sendRefusedOrder.listItem,
    author: user.historyAuthor,
    endState: 'Awaiting Response'
  };
};
