import {test} from '../../../../fixtures/fixtures.ts';
import {ConsentedCaseFactory} from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import {ConsentedEvents} from '../../../../config/case-data.ts';
import {
  applicationNotApprovedFixedHearingData
} from '../../../../resources/check_your_answer_content/update_contact_details/updateContactDetailsTable.ts';

test.describe('Consented - Application Not Approved', { tag: ['@Consented', '@Judge', '@ApplicationNotApproved'] }, (): void => {
  test('Application Not Approved with Application should be fixed for hearing first', async ({
    loginPage,
    manageCaseDashboardPage,
    caseDetailsPage,
    applicationNotApprovedPage,
    checkYourAnswersPage,
      axeUtils
  }): Promise<void> => {

    let caseId: string;

    await test.step('Set up Consented Case to Issue Application state to test ready state', async (): Promise<void> => {
      caseId = await ConsentedCaseFactory.createConsentedCaseUpToIssueApplication();
    });

    await test.step('Login to Manage Case as Judge', async (): Promise<void> => {
      await manageCaseDashboardPage.visit();
      await loginPage.loginAsRole('judge');
      await manageCaseDashboardPage.navigateToCase(caseId);
    });

    await test.step('Goto Application Not Started event', async (): Promise<void> => {
      await caseDetailsPage.selectNextStep(ConsentedEvents.orderRefusal);
    });

    await test.step('Fill Application Not Approved', async (): Promise<void> => {
      await applicationNotApprovedPage.enterAndAfterDetails('Example text');
      await applicationNotApprovedPage.checkApplicationShouldBeFixed();
      await applicationNotApprovedPage.selectJudge('District Judge');
      await axeUtils.audit();
      await applicationNotApprovedPage.navigateContinue();
      await axeUtils.audit();
      await applicationNotApprovedPage.navigateContinue();
    });

    await test.step('Assert Application Not Approved answers page', async (): Promise<void> => {
      await checkYourAnswersPage.assertCheckYourAnswersPage(applicationNotApprovedFixedHearingData);
      await axeUtils.audit();
      await applicationNotApprovedPage.navigateSubmit();
    });

    await test.step('Assert application end state is Consent Order Not Approved', async (): Promise<void> => {
      await caseDetailsPage.validateCaseState('Consent Order Not Approved');
    });
  });
});