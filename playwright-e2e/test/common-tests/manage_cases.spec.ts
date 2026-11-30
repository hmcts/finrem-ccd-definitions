import {test} from '../../fixtures/fixtures.ts';
import {ContestedCaseFactory} from '../../data-utils/factory/contested/ContestedCaseFactory.ts';
import config from '../../config/config.ts';

test.describe('Confidentiality of cases', () => {

  test(
    'Draft cases should not be visible to other users', {tag: []},
    async ({loginPage, manageCaseDashboardPage}) => {

      // Create a draft case by applicant solicitor and caseworker
      const solCaseId = await ContestedCaseFactory.createBaseContestedFormA();
      const caseworkerCaseId = await ContestedCaseFactory.createBaseContestedPaperCase();

      await manageCaseDashboardPage.visit();
      await loginPage.loginWaitForPath(config.applicant_solicitor.email, config.applicant_solicitor.password, config.manageCaseBaseURL, config.loginPaths.cases);
      await manageCaseDashboardPage.navigateToCase(solCaseId);
      await manageCaseDashboardPage.navigateToCase(caseworkerCaseId, false);
      await manageCaseDashboardPage.signOut();

      await manageCaseDashboardPage.visit();
      await loginPage.loginCaseworker();
      await manageCaseDashboardPage.navigateToCase(caseworkerCaseId);
      await manageCaseDashboardPage.navigateToCase(solCaseId, false);
      await manageCaseDashboardPage.signOut();

    }
  );
});

