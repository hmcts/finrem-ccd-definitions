import { test } from '../../fixtures/fixtures';
import config from '../../config/config';
import { ConsentedEvents } from '../../config/case-data';
import { approvedOrderTabData } from '../../resources/tab_content/consented/approve_application_tabs';
import { ConsentedCaseFactory } from '../../data-utils/factory/consented/ConsentedCaseFactory';

test(
  'Consented - Approve Application - Assign to Judge - Upload Approved Order - Send Order',
  { tag: [] },
  async ({
    loginPage,
    manageCaseDashboardPage,
    caseDetailsPage,
    approveApplicationPage,
    allocateToJudgePage,
    sendOrderPage,
    axeUtils
  }) => {
    const caseId = await test.step(
      'Create case and progress to Issue Application',
      async () => {
        return await ConsentedCaseFactory.createConsentedCaseUpToIssueApplication();
      }
    );

    await test.step('Judge rejects application', async () => {
      await manageCaseDashboardPage.visit();
      await loginPage.loginWaitForPath(
        config.judge.email,
        config.judge.password,
        config.manageCaseBaseURL,
        config.loginPaths.cases
      );

      await manageCaseDashboardPage.navigateToCase(caseId);

      await caseDetailsPage.selectNextStep(
        ConsentedEvents.approveApplication
      );

      // await approveApplicationPage.selectIsSubjectTo(true);
      // await approveApplicationPage.selectIsPensionProvider(false);
      // await approveApplicationPage.selectJudge('District Judge');

      // await axeUtils.audit();

      // await approveApplicationPage.navigateContinue();
      // await approveApplicationPage.navigateSubmit();

      await caseDetailsPage.checkHasBeenUpdated(
        ConsentedEvents.approveApplication.listItem
      );
    });

  }
);
