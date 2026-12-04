import { test } from '../../../../fixtures/fixtures.ts';
import config from '../../../../config/config.ts';
import { DateHelper } from '../../../../data-utils/DateHelper.ts';
import { ConsentedCaseFactory } from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import type { AssignToJudgeFromRespondToOrderPage } from '../../../../pages/events/assign-to-judge/AssignToJudgeFromRespondToOrderPage.ts';
import type { EventSummaryPage } from '../../../../pages/events/EventSummaryPage.ts';
import type { CaseDetailsPage } from '../../../../pages/CaseDetailsPage.ts';
import type { CaseHistoryPage } from '../../../../pages/CaseHistoryPage.ts';
import type { CaseListPage } from '../../../../pages/CaseListPage.ts';
import type { ManageCaseDashboardPage } from '../../../../pages/ManageCaseDashboardPage.ts';
import type { SigninPage } from '../../../../pages/SigninPage.ts';
import type { TaskUiChecks } from '../../../../pages/WAtasks/TaskUiChecks.ts';
import type {
  TaskDetails,
  TaskManagementAction
} from '../../../../pages/WAtasks/TaskTypes.ts';
import {
  ASSIGN_TO_JUDGE_DETAILS,
  ASSIGN_TO_JUDGE_PAGE_HEADING,
  CONSENTED_CASE_TYPE,
  EVENT_DESCRIPTION,
  EVENT_SUMMARY,
  NEXT_STEPS,
  RESPONSE_RECEIVED_STATE,
  TASK_COMPLETED_REFRESH_ATTEMPTS,
  TASK_CREATING_EVENT,
  TASK_PRIORITY,
  UNASSIGNED,
  completionEvents,
  reviewOrderResponse
} from './review_order_response.scenario.ts';

export interface ReviewOrderResponseUser {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly historyAuthor: string;
  readonly checksAllWork: boolean;
  readonly role: keyof typeof reviewOrderResponse.roles;
}

export interface TaskPerson {
  readonly searchName: string;
  readonly email: string;
}

export interface TaskAssignee extends TaskPerson {
  readonly assignedToName: string;
}

export type ManageTaskAction = Extract<TaskManagementAction, 'Cancel task' | 'Mark as done' | 'Reassign task'>;

type ClosingTaskAction = Exclude<ManageTaskAction, 'Reassign task'>;

export interface ReviewOrderResponseManageTaskUser extends ReviewOrderResponseUser, TaskAssignee {
  readonly manageActions: readonly ManageTaskAction[];
  readonly assignTask?: {
    readonly assignee: TaskAssignee;
  };
}

type SessionPages = {
  loginPage: SigninPage;
  manageCaseDashboardPage: ManageCaseDashboardPage;
};

type CheckPages = SessionPages & {
  caseDetailsPage: CaseDetailsPage;
  caseListPage: CaseListPage;
  taskUiChecks: TaskUiChecks;
};

const TASK_NAME = reviewOrderResponse.taskName;
const TEST_DETAILS = { tag: ['@waTasks', '@preview'] };
const TEST_TIMEOUT = 6 * 60 * 1000;
const COMPLETION_ROUTES = ['task Next steps', 'Next step dropdown'] as const;

const describeWithNewCasePerTest = (
  title: string,
  defineTests: (caseId: () => string) => void
): void => {
  test.describe(title, () => {
    test.describe.configure({ mode: 'parallel', retries: 0, timeout: TEST_TIMEOUT });

    let caseId: string;

    test.beforeEach(async () => {
      caseId = await ConsentedCaseFactory.createConsentedCaseUpToResponseReceived();
    });

    defineTests(() => {
      return caseId;
    });
  });
};

const loginAndOpenCase = async (
  user: ReviewOrderResponseUser,
  caseId: string,
  { loginPage, manageCaseDashboardPage }: SessionPages
): Promise<void> => {
  await test.step(`${user.name} logs in and opens the case`, async () => {
    await manageCaseDashboardPage.visit();
    await loginPage.loginWaitForPath(
      user.email,
      user.password,
      config.manageCaseBaseURL,
      config.loginPaths.worklist
    );
    await manageCaseDashboardPage.navigateToCase(caseId);
  });
};

const completeAssignToJudge = async (
  assignToJudgeFromRespondToOrderPage: AssignToJudgeFromRespondToOrderPage,
  eventSummaryPage: EventSummaryPage
): Promise<void> => {
  await assignToJudgeFromRespondToOrderPage.assertPageHeading(ASSIGN_TO_JUDGE_PAGE_HEADING);
  await assignToJudgeFromRespondToOrderPage.assignToJudge(ASSIGN_TO_JUDGE_DETAILS);
  await assignToJudgeFromRespondToOrderPage.navigateContinue();
  await eventSummaryPage.enterEventSummaryAndDescription(EVENT_SUMMARY, EVENT_DESCRIPTION);
  await eventSummaryPage.navigateSubmit();
};

const runTaskCreationChecks = async (
  user: ReviewOrderResponseUser,
  caseId: string,
  pages: CheckPages
): Promise<void> => {
  const { caseDetailsPage, caseListPage, taskUiChecks } = pages;
  const totalChecks = user.checksAllWork ? 6 : 5;

  await loginAndOpenCase(user, caseId, pages);

  await test.step(`Check 1 of ${totalChecks}: the case is in ${RESPONSE_RECEIVED_STATE}`, async () => {
    await caseDetailsPage.validateCaseState(RESPONSE_RECEIVED_STATE);
  });

  await test.step(`Check 2 of ${totalChecks}: the Tasks tab has exactly one ${TASK_NAME} task`, async () => {
    await taskUiChecks.assertTaskCount(TASK_NAME, 1);
  });

  await test.step(`${user.name} assigns the task to themselves`, async () => {
    await taskUiChecks.assignTaskToMe(TASK_NAME);
  });

  await test.step(`Check 3 of ${totalChecks}: Next steps lists the ${NEXT_STEPS.length} expected events`, async () => {
    await taskUiChecks.assertNextSteps(TASK_NAME, NEXT_STEPS);
  });

  await test.step(`Check 4 of ${totalChecks}: the case is shown in the Case list`, async () => {
    await caseListPage.assertCaseVisible(caseId, CONSENTED_CASE_TYPE, RESPONSE_RECEIVED_STATE);
  });

  await test.step(`Check 5 of ${totalChecks}: the task is shown in My work`, async () => {
    await taskUiChecks.assertTaskVisibleInWorkAllocationTab(TASK_NAME, 'My work', caseId);
  });

  if (user.checksAllWork) {
    await test.step(`Check 6 of ${totalChecks}: the task is shown in All work`, async () => {
      await taskUiChecks.assertTaskVisibleInWorkAllocationTab(TASK_NAME, 'All work', caseId);
    });
  }
};

const taskDetails = (assignedTo: string): TaskDetails => {
  return {
    name: TASK_NAME,
    priority: TASK_PRIORITY,
    dueDate: DateHelper.getFormattedDateAfterWorkingDays(reviewOrderResponse.dueInWorkingDays),
    assignedTo
  };
};

const checkTaskCard = async (
  taskUiChecks: TaskUiChecks,
  assignedTo: string,
  actions: readonly TaskManagementAction[],
  title: string
): Promise<void> => {
  await test.step(`${title}: Priority ${TASK_PRIORITY}, ${assignedTo}, only ${actions.join(', ')}`, async () => {
    await taskUiChecks.assertTaskUI(taskDetails(assignedTo), actions);
  });
};

const closeTaskAndCheckRemoved = async (
  user: ReviewOrderResponseUser,
  action: ClosingTaskAction,
  { taskUiChecks, caseHistoryPage }: { taskUiChecks: TaskUiChecks; caseHistoryPage: CaseHistoryPage }
): Promise<void> => {
  await test.step(`${user.name} clicks ${action} and confirms`, async () => {
    if (action === 'Cancel task') {
      await taskUiChecks.cancelTask(TASK_NAME);
      return;
    }

    await taskUiChecks.markTaskAsDone(TASK_NAME);
  });

  await test.step(`The ${TASK_NAME} task is no longer shown`, async () => {
    await taskUiChecks.assertTaskNotVisible(TASK_NAME, TASK_COMPLETED_REFRESH_ATTEMPTS);
  });

  await test.step(
    `The case is still in ${RESPONSE_RECEIVED_STATE}, with ${TASK_CREATING_EVENT.event} still the latest History event`,
    async () => {
      await caseHistoryPage.validateLatestHistoryEvent(TASK_CREATING_EVENT);
    }
  );
};

export const describeReviewOrderResponseTests = (user: ReviewOrderResponseUser): void => {
  describeWithNewCasePerTest(`${TASK_NAME} task tests – ${user.name}`, (caseId) => {
    const shownIn = user.checksAllWork ? 'Case list, My work and All work' : 'Case list and My work';

    test(
      `Respond To Order creates one ${TASK_NAME} task, with Next steps ${NEXT_STEPS.join(', ')}, shown in ${shownIn}`,
      TEST_DETAILS,
      async ({ loginPage, manageCaseDashboardPage, caseDetailsPage, caseListPage, taskUiChecks }) => {
        await runTaskCreationChecks(user, caseId(), {
          loginPage,
          manageCaseDashboardPage,
          caseDetailsPage,
          caseListPage,
          taskUiChecks
        });
      }
    );

    for (const { event, nextStep, expectedState } of completionEvents) {
      for (const route of COMPLETION_ROUTES) {
        const eventName = route === 'task Next steps' ? nextStep : event.listItem;

        test(
          route === 'task Next steps'
            ? `${user.name} assigns the task and completes it with ${eventName} from the task Next steps`
            : `${user.name} runs ${eventName} from the Next step dropdown without assigning the task`,
          TEST_DETAILS,
          async ({
            loginPage,
            manageCaseDashboardPage,
            caseDetailsPage,
            caseHistoryPage,
            taskUiChecks,
            assignToJudgeFromRespondToOrderPage,
            eventSummaryPage
          }) => {
            await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });

            if (route === 'task Next steps') {
              await test.step(`${user.name} assigns the task to themselves`, async () => {
                await taskUiChecks.assertTaskVisible(TASK_NAME);
                await taskUiChecks.assignTaskToMe(TASK_NAME);
              });
            } else {
              await test.step(`The ${TASK_NAME} task is shown, ${UNASSIGNED}`, async () => {
                await taskUiChecks.assertTaskUI(
                  taskDetails(UNASSIGNED),
                  reviewOrderResponse.roles[user.role].unassignedActions
                );
              });
            }

            await test.step(`${user.name} runs ${eventName} from the ${route}`, async () => {
              if (route === 'task Next steps') {
                await taskUiChecks.selectTaskNextStep(nextStep);
              } else {
                await caseDetailsPage.selectNextStep(event);
              }
              await completeAssignToJudge(assignToJudgeFromRespondToOrderPage, eventSummaryPage);
              await caseDetailsPage.checkHasBeenUpdated(event.listItem);
            });

            await test.step(
              `History shows ${event.listItem} by ${user.historyAuthor}, ending in ${expectedState}`,
              async () => {
                await caseHistoryPage.validateLatestHistoryEvent({
                  event: event.listItem,
                  author: user.historyAuthor,
                  endState: expectedState
                });
              }
            );

            if (route === 'task Next steps') {
              await test.step(`The ${TASK_NAME} task is completed`, async () => {
                await taskUiChecks.assertTaskNotVisible(TASK_NAME, TASK_COMPLETED_REFRESH_ATTEMPTS);
              });
            }
          }
        );
      }
    }
  });
};

export const describeReviewOrderResponseManageTaskTests = (
  user: ReviewOrderResponseManageTaskUser
): void => {
  const { unassignedActions, assignedActions } = reviewOrderResponse.roles[user.role];
  const { assignTask } = user;
  const assignRoutes = assignTask ? ['Assign to me', 'Assign task'] as const : ['Assign to me'] as const;

  describeWithNewCasePerTest(`${TASK_NAME} task manage actions – ${user.name}`, (caseId) => {
    if (unassignedActions.includes('Cancel task')) {
      test(
        `${user.name} cancels the ${TASK_NAME} task before it is assigned`,
        TEST_DETAILS,
        async ({ loginPage, manageCaseDashboardPage, caseHistoryPage, taskUiChecks }) => {
          await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });
          await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is shown');
          await closeTaskAndCheckRemoved(user, 'Cancel task', { taskUiChecks, caseHistoryPage });
        }
      );
    }

    for (const route of assignRoutes) {
      const assignsToOtherUser = route === 'Assign task' && assignTask !== undefined;
      const firstAssignee: TaskAssignee = assignsToOtherUser ? assignTask.assignee : user;
      const reassignee: TaskAssignee = assignsToOtherUser || !assignTask ? user : assignTask.assignee;
      const routeTitle = assignsToOtherUser
        ? `assigns the task to ${firstAssignee.searchName} with Assign task`
        : 'assigns the task to themselves';

      for (const action of user.manageActions) {
        const actionTitle = action === 'Reassign task'
          ? `reassigns it to ${reassignee.searchName}, then unassigns it`
          : `closes it with ${action}`;

        test(
          `${user.name} ${routeTitle} and ${actionTitle}`,
          TEST_DETAILS,
          async ({ loginPage, manageCaseDashboardPage, caseHistoryPage, taskUiChecks }) => {
            await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });
            await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is shown');

            if (assignsToOtherUser) {
              await test.step(`${user.name} assigns the task to ${firstAssignee.searchName}`, async () => {
                await taskUiChecks.assignTaskToUser(firstAssignee.searchName, firstAssignee.email, TASK_NAME);
              });
            } else {
              await test.step(`${user.name} clicks Assign to me`, async () => {
                await taskUiChecks.assignTaskToMe(TASK_NAME);
              });
            }

            await checkTaskCard(taskUiChecks, firstAssignee.assignedToName, assignedActions, 'The task is assigned');

            if (action !== 'Reassign task') {
              await closeTaskAndCheckRemoved(user, action, { taskUiChecks, caseHistoryPage });
              return;
            }

            await test.step(`${user.name} reassigns the task to ${reassignee.searchName}`, async () => {
              await taskUiChecks.reassignTaskToUser(reassignee.searchName, reassignee.email, 'CTSC', TASK_NAME);
            });

            await checkTaskCard(taskUiChecks, reassignee.assignedToName, assignedActions, 'The task is reassigned');

            await test.step(`${user.name} unassigns the task`, async () => {
              await taskUiChecks.unassignTask(TASK_NAME);
            });

            await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is unassigned again');
          }
        );
      }
    }
  });
};
