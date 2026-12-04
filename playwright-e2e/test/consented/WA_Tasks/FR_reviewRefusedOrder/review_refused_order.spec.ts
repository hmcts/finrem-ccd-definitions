import { test } from '../../../../fixtures/fixtures.ts';
import config from '../../../../config/config.ts';
import { ConsentedEvents } from '../../../../config/case-data.ts';
import { DateHelper } from '../../../../data-utils/DateHelper.ts';
import { ConsentedCaseFactory } from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import type { CaseDetailsPage } from '../../../../pages/CaseDetailsPage.ts';
import type { ManageCaseDashboardPage } from '../../../../pages/ManageCaseDashboardPage.ts';
import type { SigninPage } from '../../../../pages/SigninPage.ts';
import type { TaskUiChecks } from '../../../../pages/WAtasks/TaskUiChecks.ts';
import type { TaskDetails, TaskManagementAction } from '../../../../pages/WAtasks/TaskTypes.ts';
import {
  NEXT_STEPS,
  ORDER_NOT_APPROVED_STATE,
  OTHER_REFUSAL_REASON,
  TASK_COMPLETED_REFRESH_ATTEMPTS,
  TASK_PRIORITY,
  UNASSIGNED,
  ctscAdmin,
  ctscTeamLeader,
  listForHearingEvent,
  reviewRefusedOrder,
  reviewRefusedOrderUsers,
  sendOrderEvent,
  type ReviewRefusedOrderUser
} from './review_refused_order.scenario.ts';

type OpenCasePages = {
  loginPage: SigninPage;
  manageCaseDashboardPage: ManageCaseDashboardPage;
  caseDetailsPage: CaseDetailsPage;
  taskUiChecks: TaskUiChecks;
};

type ClosingTaskAction = Extract<TaskManagementAction, 'Cancel task' | 'Mark as done'>;

const TASK_NAME = reviewRefusedOrder.taskName;
const TEST_DETAILS = { tag: ['@waTasks'] };
const COMPLETION_ROUTES = ['task Next steps', 'Next step dropdown'] as const;
const CLOSING_ACTIONS: readonly ClosingTaskAction[] = ['Mark as done', 'Cancel task'];
const LIST_FOR_HEARING = ConsentedEvents.listForHearing;
const SEND_ORDER = ConsentedEvents.sendRefusedOrder;

const taskDetails = (assignedTo: string): TaskDetails => {
  return {
    name: TASK_NAME,
    priority: TASK_PRIORITY,
    dueDate: DateHelper.getFormattedDateAfterWorkingDays(reviewRefusedOrder.dueInWorkingDays),
    assignedTo
  };
};

const checkTaskCard = async (
  taskUiChecks: TaskUiChecks,
  assignedTo: string,
  actions: readonly TaskManagementAction[]
): Promise<void> => {
  await test.step(`The ${TASK_NAME} task is ${assignedTo}, with only ${actions.join(', ')}`, async () => {
    await taskUiChecks.assertTaskUI(taskDetails(assignedTo), actions);
  });
};

const openRefusedCaseTasks = async (
  user: ReviewRefusedOrderUser,
  { loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks }: OpenCasePages
): Promise<string> => {
  const caseId = await test.step('Create an issued case refused with the Other reason', async () => {
    return ConsentedCaseFactory.createConsentedCaseUpToOrderNotApproved(OTHER_REFUSAL_REASON);
  });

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

  await test.step(`The case is in ${ORDER_NOT_APPROVED_STATE}`, async () => {
    await caseDetailsPage.validateCaseState(ORDER_NOT_APPROVED_STATE);
  });

  await test.step(`The Tasks tab has exactly one ${TASK_NAME} task`, async () => {
    await taskUiChecks.navigateToTasks();
    await taskUiChecks.assertTaskCount(TASK_NAME, 1);
  });

  await checkTaskCard(taskUiChecks, UNASSIGNED, reviewRefusedOrder.roles[user.role].unassignedActions);

  return caseId;
};

const assignToMe = async (user: ReviewRefusedOrderUser, taskUiChecks: TaskUiChecks): Promise<void> => {
  await test.step(`${user.name} assigns the task to themselves`, async () => {
    await taskUiChecks.assignTaskToMe(TASK_NAME);
  });

  await checkTaskCard(taskUiChecks, user.assignedToName, reviewRefusedOrder.roles[user.role].assignedActions);
};

const checkTaskGone = async (taskUiChecks: TaskUiChecks): Promise<void> => {
  await test.step(`The ${TASK_NAME} task is no longer shown`, async () => {
    await taskUiChecks.navigateToTasks();
    await taskUiChecks.assertTaskNotVisible(TASK_NAME, TASK_COMPLETED_REFRESH_ATTEMPTS);
  });
};

const closeTaskAndCheckRemoved = async (
  user: ReviewRefusedOrderUser,
  action: ClosingTaskAction,
  { caseDetailsPage, taskUiChecks }: Pick<OpenCasePages, 'caseDetailsPage' | 'taskUiChecks'>
): Promise<void> => {
  await test.step(`${user.name} clicks ${action} and confirms`, async () => {
    if (action === 'Cancel task') {
      await taskUiChecks.cancelTask(TASK_NAME);
      return;
    }

    await taskUiChecks.markTaskAsDone(TASK_NAME);
  });

  await checkTaskGone(taskUiChecks);

  await test.step(`The case is still in ${ORDER_NOT_APPROVED_STATE}`, async () => {
    await caseDetailsPage.validateCaseState(ORDER_NOT_APPROVED_STATE);
  });
};

for (const user of reviewRefusedOrderUsers) {
  test.describe(`${TASK_NAME} task tests – ${user.name}`, () => {
    for (const route of COMPLETION_ROUTES) {
      test(
        route === 'task Next steps'
          ? `${user.name} completes the ${TASK_NAME} task with ${NEXT_STEPS[0]} from the task Next steps`
          : `${user.name} completes the ${TASK_NAME} task with ${LIST_FOR_HEARING.listItem} from the Next step dropdown without assigning it`,
        TEST_DETAILS,
        async ({
          loginPage,
          manageCaseDashboardPage,
          caseDetailsPage,
          caseHistoryPage,
          taskUiChecks,
          listForHearingPage
        }) => {
          const historyEvent = listForHearingEvent(user);
          const caseId = await openRefusedCaseTasks(user, {
            loginPage,
            manageCaseDashboardPage,
            caseDetailsPage,
            taskUiChecks
          });

          if (route === 'task Next steps') {
            await assignToMe(user, taskUiChecks);

            await test.step(`Next steps lists ${NEXT_STEPS.join(' and ')}`, async () => {
              await taskUiChecks.assertNextSteps(TASK_NAME, NEXT_STEPS);
            });
          }

          await test.step(`${user.name} runs ${LIST_FOR_HEARING.listItem} from the ${route} without adding a hearing`, async () => {
            if (route === 'task Next steps') {
              await taskUiChecks.selectTaskNextStep(NEXT_STEPS[0]);
            } else {
              await caseDetailsPage.selectNextStep(LIST_FOR_HEARING);
            }
            await listForHearingPage.assertNoHearingPage(caseId);
            await listForHearingPage.navigateContinue();
            await listForHearingPage.assertEmptyCheckYourAnswers();
            await listForHearingPage.navigateSubmit();
            await caseDetailsPage.checkHasBeenUpdated(LIST_FOR_HEARING.listItem);
          });

          await test.step(`History shows ${historyEvent.event} by ${historyEvent.author}, ending in ${historyEvent.endState}`, async () => {
            await caseHistoryPage.validateLatestHistoryEvent(historyEvent);
          });

          await checkTaskGone(taskUiChecks);
        }
      );
    }

    if (reviewRefusedOrder.roles[user.role].unassignedActions.includes('Cancel task')) {
      test(
        `${user.name} cancels the ${TASK_NAME} task before it is assigned`,
        TEST_DETAILS,
        async ({ loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks }) => {
          await openRefusedCaseTasks(user, { loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks });
          await closeTaskAndCheckRemoved(user, 'Cancel task', { caseDetailsPage, taskUiChecks });
        }
      );
    }

    for (const action of CLOSING_ACTIONS) {
      test(
        `${user.name} assigns the ${TASK_NAME} task to themselves and closes it with ${action}`,
        TEST_DETAILS,
        async ({ loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks }) => {
          await openRefusedCaseTasks(user, { loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks });
          await assignToMe(user, taskUiChecks);
          await closeTaskAndCheckRemoved(user, action, { caseDetailsPage, taskUiChecks });
        }
      );
    }

    if (user.role === 'teamLeader') {
      test(
        `${user.name} assigns the ${TASK_NAME} task to ${ctscAdmin.searchName}, reassigns it to themselves, then unassigns it`,
        TEST_DETAILS,
        async ({ loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks }) => {
          const { unassignedActions, assignedActions } = reviewRefusedOrder.roles[user.role];

          await openRefusedCaseTasks(user, { loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks });

          await test.step(`${user.name} assigns the task to ${ctscAdmin.searchName} with Assign task`, async () => {
            await taskUiChecks.assignTaskToUser(ctscAdmin.searchName, ctscAdmin.email, TASK_NAME);
          });

          await checkTaskCard(taskUiChecks, ctscAdmin.assignedToName, assignedActions);

          await test.step(`${user.name} reassigns the task to ${user.searchName}`, async () => {
            await taskUiChecks.reassignTaskToUser(user.searchName, user.email, 'CTSC', TASK_NAME);
          });

          await checkTaskCard(taskUiChecks, user.assignedToName, assignedActions);

          await test.step(`${user.name} unassigns the task`, async () => {
            await taskUiChecks.unassignTask(TASK_NAME);
          });

          await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions);
        }
      );
    }
  });
}

test.describe(`${TASK_NAME} task tests – ${SEND_ORDER.listItem}`, () => {
  for (const user of [ctscAdmin, ctscTeamLeader]) {
    test(
      `${user.name} completes the ${TASK_NAME} task with ${NEXT_STEPS[1]} from the task Next steps`,
      TEST_DETAILS,
      async ({
        loginPage,
        manageCaseDashboardPage,
        caseDetailsPage,
        caseHistoryPage,
        taskUiChecks,
        sendOrderPage
      }) => {
        const historyEvent = sendOrderEvent(user);

        await openRefusedCaseTasks(user, { loginPage, manageCaseDashboardPage, caseDetailsPage, taskUiChecks });
        await assignToMe(user, taskUiChecks);

        await test.step(`Next steps lists ${NEXT_STEPS.join(' and ')}`, async () => {
          await taskUiChecks.assertNextSteps(TASK_NAME, NEXT_STEPS);
        });

        await test.step(`${user.name} runs ${SEND_ORDER.listItem} from the task Next steps`, async () => {
          await taskUiChecks.selectTaskNextStep(NEXT_STEPS[1]);
          await sendOrderPage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(SEND_ORDER.listItem);
        });

        await test.step(`History shows ${historyEvent.event} by ${historyEvent.author}, ending in ${historyEvent.endState}`, async () => {
          await caseHistoryPage.validateLatestHistoryEvent(historyEvent);
        });

        await checkTaskGone(taskUiChecks);
      }
    );
  }
});
