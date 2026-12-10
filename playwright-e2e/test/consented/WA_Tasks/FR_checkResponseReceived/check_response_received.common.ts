import { expect, test } from '../../../../fixtures/fixtures.ts';
import config from '../../../../config/config.ts';
import { CommonEvents, ConsentedEvents, type CaseEvent } from '../../../../config/case-data.ts';
import { DateHelper } from '../../../../data-utils/DateHelper.ts';
import { ConsentedCaseFactory } from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import { ConsentedEventApi } from '../../../../data-utils/api/consented/ConsentedEventApi.ts';
import type { CloseCasePage } from '../../../../pages/events/close-case/CloseCasePage.ts';
import type { CreateGeneralEmailPage } from '../../../../pages/events/create-general-email/CreateGeneralEmailPage.ts';
import type { CreateGeneralLetterPage } from '../../../../pages/events/create-general-letter/CreateGeneralLetterPage.ts';
import type { ListForHearingPage } from '../../../../pages/events/list-for-hearing/ListForHearingPage.ts';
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
  CONSENTED_CASE_TYPE,
  GENERAL_EMAIL_BODY,
  GENERAL_LETTER_ADDRESSEE,
  GENERAL_LETTER_BODY,
  INFORMATION_RECEIVED_CCD_STATE,
  INFORMATION_RECEIVED_STATE,
  NEXT_STEPS,
  TASK_COMPLETED_REFRESH_ATTEMPTS,
  TASK_CREATING_EVENT,
  TASK_PRIORITY,
  UNASSIGNED,
  checkResponseReceived,
  completionEvents,
  finalHearingDetails
} from './check_response_received.scenario.ts';

export interface CheckResponseReceivedUser {
  readonly name: string;
  readonly email: string;
  readonly password: string;
  readonly displayName: string;
  readonly role: keyof typeof checkResponseReceived.roles;
}

type ClosingTaskAction = Extract<TaskManagementAction, 'Cancel task' | 'Mark as done'>;

type SessionPages = {
  loginPage: SigninPage;
  manageCaseDashboardPage: ManageCaseDashboardPage;
};

type TaskPages = SessionPages & {
  taskUiChecks: TaskUiChecks;
};

type CheckPages = TaskPages & {
  caseDetailsPage: CaseDetailsPage;
  caseListPage: CaseListPage;
};

type EventPages = {
  closeCasePage: CloseCasePage;
  createGeneralEmailPage: CreateGeneralEmailPage;
  createGeneralLetterPage: CreateGeneralLetterPage;
  listForHearingPage: ListForHearingPage;
};

const TASK_NAME = checkResponseReceived.taskName;
const TEST_DETAILS = { tag: ['@waTasks'] };
const CLOSING_SCENARIOS: readonly { testId: string; action: ClosingTaskAction }[] = [
  { testId: 'CRR-08', action: 'Cancel task' },
  { testId: 'CRR-09', action: 'Mark as done' }
];
const TEST_TIMEOUT = 6 * 60 * 1000;

const createCheckResponseReceivedTask = async (): Promise<string> => {
  const caseId = await ConsentedCaseFactory.createConsentedCaseUpToAwaitingInformation();
  const state = await ConsentedEventApi.solicitorUploadDocument(caseId);

  expect(state).toBe(INFORMATION_RECEIVED_CCD_STATE);
  return caseId;
};

const describeWithNewCasePerTest = (
  title: string,
  defineTests: (caseId: () => string) => void
): void => {
  test.describe(title, () => {
    test.describe.configure({ mode: 'parallel', retries: 0, timeout: TEST_TIMEOUT });

    let caseId: string;

    test.beforeEach(async () => {
      caseId = await createCheckResponseReceivedTask();
    });

    defineTests(() => {
      return caseId;
    });
  });
};

const loginAndOpenCase = async (
  user: CheckResponseReceivedUser,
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

const reopenTask = async (
  user: CheckResponseReceivedUser,
  caseId: string,
  { manageCaseDashboardPage, taskUiChecks }: Omit<TaskPages, 'loginPage'>
): Promise<void> => {
  await test.step(`${user.name} reopens the case`, async () => {
    await manageCaseDashboardPage.navigateToCase(caseId);
    await taskUiChecks.assertTaskVisible(TASK_NAME);
  });
};

const completeEvent = async (
  user: CheckResponseReceivedUser,
  event: CaseEvent,
  pages: EventPages
): Promise<void> => {
  switch (event.ccdCallback) {
  case CommonEvents.createGeneralEmail.ccdCallback:
    await pages.createGeneralEmailPage.enterReceipientEmail(config.respondent_solicitor.email);
    await pages.createGeneralEmailPage.enterBodyOfEmail(GENERAL_EMAIL_BODY);
    await pages.createGeneralEmailPage.navigateContinue();
    await pages.createGeneralEmailPage.navigateSubmit();
    return;
  case ConsentedEvents.createGeneralLetter.ccdCallback:
    await pages.createGeneralLetterPage.selectAddressee(GENERAL_LETTER_ADDRESSEE);
    await pages.createGeneralLetterPage.enterCreatedBy(user.name);
    await pages.createGeneralLetterPage.enterLetterBody(GENERAL_LETTER_BODY);
    await pages.createGeneralLetterPage.navigateContinue();
    await pages.createGeneralLetterPage.navigateContinue();
    await pages.createGeneralLetterPage.navigateSubmit();
    return;
  case ConsentedEvents.listForHearing.ccdCallback:
    await pages.listForHearingPage.addHearing(finalHearingDetails());
    await pages.listForHearingPage.navigateContinue();
    await pages.listForHearingPage.navigateSubmit();
    return;
  case CommonEvents.closeCase.ccdCallback:
    await pages.closeCasePage.enterCloseDate();
    await pages.closeCasePage.navigateSubmit();
    await pages.closeCasePage.navigateSubmit();
    return;
  default:
    await pages.closeCasePage.navigateSubmit();
  }
};

const runTaskCreationChecks = async (
  user: CheckResponseReceivedUser,
  caseId: string,
  pages: CheckPages
): Promise<void> => {
  const { caseDetailsPage, caseListPage, taskUiChecks } = pages;

  await loginAndOpenCase(user, caseId, pages);

  await test.step(`Check 1 of 5: the case is in ${INFORMATION_RECEIVED_STATE}`, async () => {
    await caseDetailsPage.validateCaseState(INFORMATION_RECEIVED_STATE);
  });

  await test.step(`Check 2 of 5: the Tasks tab has exactly one ${TASK_NAME} task`, async () => {
    await taskUiChecks.assertTaskCount(TASK_NAME, 1);
  });

  await test.step(`${user.name} assigns the task to themselves`, async () => {
    await taskUiChecks.assignTaskToMe(TASK_NAME);
  });

  await test.step(`Check 3 of 5: Next steps lists the ${NEXT_STEPS.length} expected events`, async () => {
    await taskUiChecks.assertNextSteps(TASK_NAME, NEXT_STEPS);
  });

  await test.step('Check 4 of 5: the case is shown in the Case list', async () => {
    await caseListPage.assertCaseVisible(caseId, CONSENTED_CASE_TYPE, INFORMATION_RECEIVED_STATE);
  });

  await test.step('Check 5 of 5: the task is shown in My work', async () => {
    await taskUiChecks.assertTaskVisibleInWorkAllocationTab(TASK_NAME, 'My work', caseId);
  });
};

const taskDetails = (assignedTo: string): TaskDetails => {
  return {
    name: TASK_NAME,
    priority: TASK_PRIORITY,
    dueDate: DateHelper.getFormattedDateAfterWorkingDays(checkResponseReceived.dueInWorkingDays),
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
  user: CheckResponseReceivedUser,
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
    `The case is still in ${INFORMATION_RECEIVED_STATE}, with ${TASK_CREATING_EVENT.event} still the latest History event`,
    async () => {
      await caseHistoryPage.validateLatestHistoryEvent(TASK_CREATING_EVENT);
    }
  );
};

export const describeCheckResponseReceivedTests = (user: CheckResponseReceivedUser): void => {
  describeWithNewCasePerTest(`${TASK_NAME} task tests – ${user.name}`, (caseId) => {
    for (const { testId, event, expectedState, checksTaskCreation } of completionEvents) {
      const title = checksTaskCreation
        ? `Solicitor upload creates one ${TASK_NAME} task and ${user.name} completes it with ${event.listItem}`
        : `${user.name} completes the task with ${event.listItem}`;

      test(
        `${testId} ${title}`,
        TEST_DETAILS,
        async ({
          loginPage,
          manageCaseDashboardPage,
          caseDetailsPage,
          caseListPage,
          caseHistoryPage,
          taskUiChecks,
          closeCasePage,
          createGeneralEmailPage,
          createGeneralLetterPage,
          listForHearingPage
        }) => {
          if (checksTaskCreation) {
            await runTaskCreationChecks(user, caseId(), {
              loginPage,
              manageCaseDashboardPage,
              caseDetailsPage,
              caseListPage,
              taskUiChecks
            });
            await reopenTask(user, caseId(), { manageCaseDashboardPage, taskUiChecks });
          } else {
            await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });

            await test.step(`${user.name} assigns the task to themselves`, async () => {
              await taskUiChecks.assertTaskVisible(TASK_NAME);
              await taskUiChecks.assignTaskToMe(TASK_NAME);
            });
          }

          await test.step(`${user.name} completes ${event.listItem} from Next steps`, async () => {
            await taskUiChecks.selectTaskNextStep(event.listItem);
            await completeEvent(user, event, {
              closeCasePage,
              createGeneralEmailPage,
              createGeneralLetterPage,
              listForHearingPage
            });
            await caseDetailsPage.checkHasBeenUpdated(event.listItem);
          });

          await test.step(
            `History shows ${event.listItem} by ${user.displayName}, ending in ${expectedState}`,
            async () => {
              await caseHistoryPage.validateLatestHistoryEvent({
                event: event.listItem,
                author: user.displayName,
                endState: expectedState
              });
              console.info('%s Case %s: %s, now in %s', testId, caseId(), event.listItem, expectedState);
            }
          );

          await test.step(`The ${TASK_NAME} task is completed`, async () => {
            await taskUiChecks.assertTaskNotVisible(TASK_NAME, TASK_COMPLETED_REFRESH_ATTEMPTS);
          });
        }
      );
    }
  });
};

export const describeCheckResponseReceivedCloseTaskTests = (user: CheckResponseReceivedUser): void => {
  const { unassignedActions, assignedActions } = checkResponseReceived.roles[user.role];

  describeWithNewCasePerTest(`${TASK_NAME} task manage actions – ${user.name}`, (caseId) => {
    for (const { testId, action } of CLOSING_SCENARIOS) {
      test(
        `${testId} ${user.name} assigns the task to themselves and closes it with ${action}`,
        TEST_DETAILS,
        async ({ loginPage, manageCaseDashboardPage, caseHistoryPage, taskUiChecks }) => {
          await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });
          await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is shown');

          await test.step(`${user.name} clicks Assign to me`, async () => {
            await taskUiChecks.assignTaskToMe(TASK_NAME);
          });

          await checkTaskCard(taskUiChecks, user.displayName, assignedActions, 'The task is assigned');
          await closeTaskAndCheckRemoved(user, action, { taskUiChecks, caseHistoryPage });
        }
      );
    }
  });
};

export const describeCheckResponseReceivedTeamLeaderTests = (
  user: CheckResponseReceivedUser,
  colleague: CheckResponseReceivedUser
): void => {
  const { unassignedActions, assignedActions } = checkResponseReceived.roles[user.role];

  describeWithNewCasePerTest(`${TASK_NAME} task manage actions – ${user.name}`, (caseId) => {
    test(
      `CRR-10 ${user.name} assigns the task to ${colleague.name}, reassigns it to themselves, unassigns it and cancels it`,
      TEST_DETAILS,
      async ({ loginPage, manageCaseDashboardPage, caseHistoryPage, taskUiChecks }) => {
        await loginAndOpenCase(user, caseId(), { loginPage, manageCaseDashboardPage });
        await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is shown');

        await test.step(`${user.name} assigns the task to ${colleague.name}`, async () => {
          await taskUiChecks.assignTaskToUser(colleague.displayName, colleague.email, TASK_NAME);
        });

        await checkTaskCard(taskUiChecks, colleague.displayName, assignedActions, 'The task is assigned');

        await test.step(`${user.name} reassigns the task to themselves`, async () => {
          await taskUiChecks.reassignTaskToUser(user.displayName, user.email, 'CTSC', TASK_NAME);
        });

        await checkTaskCard(taskUiChecks, user.displayName, assignedActions, 'The task is reassigned');

        await test.step('The task is shown in My work and All work', async () => {
          await taskUiChecks.assertTaskVisibleInWorkAllocationTab(TASK_NAME, 'My work', caseId());
          await taskUiChecks.assertTaskVisibleInWorkAllocationTab(TASK_NAME, 'All work', caseId(), { fromLastPage: true });
        });

        await reopenTask(user, caseId(), { manageCaseDashboardPage, taskUiChecks });

        await test.step(`${user.name} unassigns the task`, async () => {
          await taskUiChecks.unassignTask(TASK_NAME);
        });

        await checkTaskCard(taskUiChecks, UNASSIGNED, unassignedActions, 'The task is unassigned again');
        await closeTaskAndCheckRemoved(user, 'Cancel task', { taskUiChecks, caseHistoryPage });
      }
    );
  });
};
