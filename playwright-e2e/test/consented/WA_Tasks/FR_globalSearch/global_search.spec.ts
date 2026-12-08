import { test } from '../../../../fixtures/fixtures.ts';
import config from '../../../../config/config.ts';
import {
  applicantFullName,
  createGlobalSearchCase,
  DEMO_ONLY_REASON,
  expectedResult,
  type GlobalSearchCase,
  noMatchCriteria,
  searchScenarios,
  users
} from './global_search.scenario.ts';

// Demo judges don't use the AAT password. Falling back to it would only fail
// the login, and repeated failures lock the judge's account.
const demoJudgePasswordSet = Boolean(process.env.WA_JUDGE_PASSWORD_DEMO);
const JUDGE_SKIP_REASON = 'Set WA_JUDGE_LOPEZ_USERNAME, WA_JUDGE_WILLIAM_PAGE_USERNAME and WA_JUDGE_PASSWORD_DEMO to run the judge global search tests';

// DFR-5100 ConsFR global search (DFR-5593 judicial users, DFR-5582 solicitors).
// Global search is only set up on Demo. The tests share one case and only
// read it, so they run one after another in a single worker.
test.describe('Consented global search', { tag: ['@globalSearch'] }, () => {
  test.describe.configure({ mode: 'default' });

  let searchCase: GlobalSearchCase;

  test.beforeAll(async () => {
    test.skip(!config.isDemo, DEMO_ONLY_REASON);
    searchCase = await createGlobalSearchCase();
  });

  test('CTSC admin can find a consented case by each search field', async ({ judgeSession, globalSearchPage }) => {
    test.skip(!users.ctscAdmin.email || !users.ctscAdmin.password, 'Set CTSC_ADMIN_USERNAME and STAFF_FR_PASSWORD');
    const { caseId } = searchCase;

    await judgeSession.signIn(users.ctscAdmin);
    await globalSearchPage.open();

    for (const scenario of searchScenarios) {
      await test.step(`Search by ${scenario.title}`, async () => {
        await globalSearchPage.searchUntilListed(scenario.criteria(searchCase), caseId);
        await globalSearchPage.expectOnlyResult(caseId);
        await globalSearchPage.expectResult(caseId, expectedResult(searchCase));
      });
    }

    await test.step('Open the case from the results', async () => {
      await globalSearchPage.viewCase(caseId);
    });

    await test.step('A search that matches no case shows No results found', async () => {
      await globalSearchPage.open();
      await globalSearchPage.search(noMatchCriteria());
      await globalSearchPage.expectNoResults();
    });
  });

  test('Judge in the case\'s region can find and open the case', async ({ judgeSession, globalSearchPage }) => {
    const judge = users.inRegionJudge;
    test.skip(!judge.email || !demoJudgePasswordSet, JUDGE_SKIP_REASON);
    const { caseId } = searchCase;

    await judgeSession.signIn(judge);
    await globalSearchPage.open();

    await test.step('Search by case reference', async () => {
      await globalSearchPage.searchUntilListed({ caseReference: caseId }, caseId);
      await globalSearchPage.expectResult(caseId, expectedResult(searchCase));
    });

    await test.step('Search by applicant name', async () => {
      await globalSearchPage.searchUntilListed({ name: applicantFullName(searchCase) }, caseId);
      await globalSearchPage.expectOnlyResult(caseId);
    });

    await test.step(`${judge.name} opens the case straight from the results`, async () => {
      await globalSearchPage.viewCase(caseId);
    });
  });

  // Search is not limited by region: a judge from another region still sees
  // the case in the results.
  test('Judge outside the case\'s region can still find the case', async ({ judgeSession, globalSearchPage }) => {
    const judge = users.outOfRegionJudge;
    test.skip(!judge.email || !demoJudgePasswordSet, JUDGE_SKIP_REASON);
    const { caseId } = searchCase;

    await judgeSession.signIn(judge);
    await globalSearchPage.open();
    await globalSearchPage.searchUntilListed({ caseReference: caseId }, caseId);
    await globalSearchPage.expectResult(caseId, expectedResult(searchCase));
  });
});

// DFR-5582: solicitors have no GS_profile, so they get no global search.
test.describe('Consented global search for solicitors', { tag: ['@globalSearch'] }, () => {
  test.beforeEach(() => {
    test.skip(!config.isDemo, DEMO_ONLY_REASON);
  });

  test('Solicitor cannot use global search', async ({ loginPage, manageCaseDashboardPage, globalSearchPage }) => {
    const { solicitor } = users;
    await manageCaseDashboardPage.visit();
    await loginPage.loginWaitForPath(solicitor.email, solicitor.password, config.manageCaseBaseURL, config.loginPaths.cases);
    await globalSearchPage.expectSearchNotAvailable();
  });
});
