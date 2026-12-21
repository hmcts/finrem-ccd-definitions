import {test} from '../../../fixtures/fixtures.ts';
import {ContestedCaseFactory} from '../../../data-utils/factory/contested/ContestedCaseFactory.ts';
import config from '../../../config/config.ts';
import {ContestedEvents} from '../../../config/case-data.ts';
import {consentOrderTable} from '../../../resources/check_your_answer_content/consent_order/consentOrderTable.ts';
import {DateHelper} from '../../../data-utils/DateHelper.ts';
import {envTestData} from '../../../data-utils/test_data/EnvTestDataConfig.ts';
import { ContestedEventApi } from '../../../data-utils/api/contested/ContestedEventApi.ts';

test.describe(
  'Consent order in contested case',
  { tag: ['@ConsentInContested'] },
  () => {
    test(
      'Create consent order in Form A contested case - Consent Order - General Consent Order - respond to consent order - assign to judge - approve consent application - send consent order - close case',
      { tag: ['@accessibility'] },
      async ({
        loginPage,
        manageCaseDashboardPage,
        caseDetailsPage,
        checkYourAnswersPage,
        consentApplicationApprovePage,
        sendOrderPage,
        closeCasePage,
        eventSummaryPage,
        axeUtils
      }) => {

        const caseId = await test.step('Create Form A case and assign to judge', async () => {
          return ContestedCaseFactory.createAndProcessFormAUpToAssignToJudgeConsent();
        });

        await test.step('Sign in as judge and open case', async () => {
          await manageCaseDashboardPage.visit();
          await loginPage.loginWaitForPath(
            config.judge.email,
            config.judge.password,
            config.manageCaseBaseURL,
            config.loginPaths.cases
          );
          await manageCaseDashboardPage.navigateToCase(caseId);
        });
        await test.step('Complete consent application approval', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.consentApplicationApproved);
          const url = ContestedEvents.consentApplicationApproved.ccdCallback;
          await consentApplicationApprovePage.assertConsentApplicationApprovedPage();
          await consentApplicationApprovePage.assertMandatoryFields();
          await consentApplicationApprovePage.selectSubjectToDecreeAbsoluteValue(true);
          await consentApplicationApprovePage.selectCopyOfOrderToPensionProvider(true, 'The Court');
          await consentApplicationApprovePage.selectJudge('District Judge');
          await consentApplicationApprovePage.enterCourtDate();
          await axeUtils.audit();
          await consentApplicationApprovePage.navigateContinue(url + '/submit');
        });

        await test.step('Submit approval and verify consent order process', async () => {
          await checkYourAnswersPage.assertCheckYourAnswersPage({
            tableName: 'Check your answers',
            rows: [
              { cellItem: 'Is the consent order approved subject to decree absolute, final order, judicial separation, or nullity?', value: 'Yes' },
              { cellItem: 'Does a copy of this order need to be served to the pension provider?', value: 'Yes' },
              { cellItem: 'Who is responsible for sending a copy of the order to the pension provider?', value: 'The Court' },
              { cellItem: 'Select Judge', value: 'District Judge' },
              { cellItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
              { cellItem: 'Date of order', value: DateHelper.getTodayFormattedDate() }
            ]
          });
          await consentApplicationApprovePage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.consentApplicationApproved.listItem);
          await caseDetailsPage.assertTabData([
            {
              tabName: 'Consent Order Process',
              tabContent: [
                { tabItem: 'Is the consent order approved subject to decree absolute, final order, judicial separation, or nullity?', value: 'Yes' },
                { tabItem: 'Does a copy of this order need to be served to the pension provider?', value: 'Yes' },
                { tabItem: 'Who is responsible for sending a copy of the order to the pension provider?', value: 'The Court' },
                { tabItem: 'Select Judge', value: 'District Judge' },
                { tabItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
                { tabItem: 'Date of order', value: DateHelper.getTodayFormattedDate() }
              ]
            }
          ]);
        });
        await test.step('Sign out as judge', async () => {
          await manageCaseDashboardPage.signOut();
        });

        await test.step('Sign in as caseworker and open case', async () => {
          await manageCaseDashboardPage.visit();
          await loginPage.loginCaseworker();
          await manageCaseDashboardPage.navigateToCase(caseId);
        });
        await test.step('Send consent order', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.sendConsentOrder);
          await sendOrderPage.navigateContinue();
          await sendOrderPage.navigateContinue();
          await checkYourAnswersPage.assertCheckYourAnswersPage({
            tableName: 'Check your answers',
            rows: [
              { cellItem: 'Who should receive this order?', value: 'Applicant - Frodo BagginsRespondent - Smeagol Gollum'}
            ]
          });
          await sendOrderPage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.sendConsentOrder.listItem);
        });

        await test.step('Close case', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.closeCase);
          await closeCasePage.enterCloseDate({
            day: '01',
            month: '01',
            year: '2025'
          });
          await closeCasePage.navigateSubmit();
          await closeCasePage.enterEventSummary('Closing the case');
          await eventSummaryPage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.closeCase.listItem);
        });
        await test.step('Sign out as caseworker', async () => {
          await manageCaseDashboardPage.signOut();
        });
      });

    test(
      'Create consent order in Form A contested case - Consent Order - assign to judge - Consent order not approved - respond to consent order - assign to judge - approve - send consent order - close case',
      { tag: ['@accessibility'] },
      async ({
        loginPage,
        manageCaseDashboardPage,
        caseDetailsPage,
        checkYourAnswersPage,
        consentOrderNotApprovedPage,
        consentApplicationApprovePage,
        sendOrderPage,
        closeCasePage,
        eventSummaryPage,
        axeUtils
      }) => {

        const caseId = await test.step('Create Form A case and assign to judge', async () => {
          return ContestedCaseFactory.createAndProcessFormAUpToAssignToJudgeConsent();
        });

        await test.step('Sign in as judge and open case', async () => {
          await manageCaseDashboardPage.visit();
          await loginPage.loginWaitForPath(
            config.judge.email,
            config.judge.password,
            config.manageCaseBaseURL,
            config.loginPaths.cases
          );
          await manageCaseDashboardPage.navigateToCase(caseId);
        });

        await test.step('Complete consent order refusal', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.consentOrderNotApproved);
          const url = ContestedEvents.consentOrderNotApproved.ccdCallback;

          await consentOrderNotApprovedPage.assertPageTitle();
          await consentOrderNotApprovedPage.assertMandatoryFields();
          await consentOrderNotApprovedPage.verifyReasonsForRefusal();
          await consentOrderNotApprovedPage.selectAllReasonsForRefusal();
          await consentOrderNotApprovedPage.selectJudge('His Honour Judge');
          await axeUtils.audit();
          await consentOrderNotApprovedPage.navigateContinue();
          await consentOrderNotApprovedPage.navigateContinue(url + '/submit');
        });
        await test.step('Submit refusal and verify consent order process', async () => {
          const reasons = [
            'Insufficient information has been provided as to the parties’ capital positions if the order were effected',
            'Insufficient information has been provided as to the parties’ housing needs and whether they are met by the order',
            'Insufficient information has been provided as to the justification for departure from equality of capital',
            'Insufficient information has been provided as to the parties’ pension provision if the order were effected',
            'Insufficient information has been provided as to the children’s housing needs and whether they are met by the order',
            'The pension annex has not been attached',
            'It is unclear whether the Respondent has obtained independent legal advice',
            'The D81 form is incomplete',
            'Application should be fixed for hearing on first available date for 20 minutes when the Court will consider whether the draft order should be approved. Both parties should attend and if they do not do so the Court may not approve the order',
            'Financial Remedy application to be transferred to the Applicant’s home court to consider listing directions',
            'Entire case to be transferred to the Applicant’s home court to consider listing directions',
            'The proposed order does not appear to be fair taking account of S25 Matrimonial Causes Act 1973.  The parties are requested to explain more fully the thinking behind the order and why it is fair.',
            'Please provide a breakdown of the pension values/property values as it is not possible to understand the values of what each party will receive.'
          ];

          await checkYourAnswersPage.assertCheckYourAnswersPage({
            tableName: 'Check your answers',
            rows: [
              'Application Not Approved',
              'Reason for Refusal',
              ...reasons,
              { cellItem: 'Select Judge', value: 'His Honour Judge' },
              { cellItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
              { cellItem: 'Date of order', value: DateHelper.getTodayFormattedDate() }
            ]
          });

          await consentOrderNotApprovedPage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.consentOrderNotApproved.listItem);
          await caseDetailsPage.assertTabData([
            {
              tabName: 'Consent Order Process',
              tabContent: [
                'Refused Order Collection',
                'Consent Order Annexed and Stamped'
              ]
            }
          ]);
        });
        await test.step('Respond to consent order and assign to judge via API', async () => {
          await ContestedEventApi.caseworkerRespondToConsentOrder(caseId);
          await ContestedEventApi.caseworkerAssignToJudgeConsent(caseId);
        });

        await test.step('Complete consent application approval', async () => {
          await manageCaseDashboardPage.navigateToCase(caseId);
          await caseDetailsPage.selectNextStep(ContestedEvents.consentApplicationApproved);
          const url = ContestedEvents.consentApplicationApproved.ccdCallback;
          await consentApplicationApprovePage.assertConsentApplicationApprovedPage();
          await consentApplicationApprovePage.assertMandatoryFields();
          await consentApplicationApprovePage.selectSubjectToDecreeAbsoluteValue(true);
          await consentApplicationApprovePage.selectCopyOfOrderToPensionProvider(true, 'The Court');
          await consentApplicationApprovePage.selectJudge('District Judge');
          await consentApplicationApprovePage.enterCourtDate();
          await consentApplicationApprovePage.navigateContinue(url + '/submit');
        });

        await test.step('Submit approval and verify consent order process', async () => {
          await checkYourAnswersPage.assertCheckYourAnswersPage({
            tableName: 'Check your answers',
            rows: [
              { cellItem: 'Is the consent order approved subject to decree absolute, final order, judicial separation, or nullity?', value: 'Yes' },
              { cellItem: 'Does a copy of this order need to be served to the pension provider?', value: 'Yes' },
              { cellItem: 'Who is responsible for sending a copy of the order to the pension provider?', value: 'The Court' },
              { cellItem: 'Select Judge', value: 'District Judge' },
              { cellItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
              { cellItem: 'Date of order', value: DateHelper.getTodayFormattedDate() }
            ]
          });
          await consentApplicationApprovePage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.consentApplicationApproved.listItem);
          await caseDetailsPage.assertTabData([
            {
              tabName: 'Consent Order Process',
              tabContent: [
                { tabItem: 'Is the consent order approved subject to decree absolute, final order, judicial separation, or nullity?', value: 'Yes' },
                { tabItem: 'Does a copy of this order need to be served to the pension provider?', value: 'Yes' },
                { tabItem: 'Who is responsible for sending a copy of the order to the pension provider?', value: 'The Court' },
                { tabItem: 'Select Judge', value: 'District Judge' },
                { tabItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
                { tabItem: 'Date of order', value: DateHelper.getTodayFormattedDate() }
              ]
            }
          ]);
        });
        await test.step('Sign out as judge', async () => {
          await manageCaseDashboardPage.signOut();
        });

        await test.step('Sign in as caseworker and open case', async () => {
          await manageCaseDashboardPage.visit();
          await loginPage.loginCaseworker();
          await manageCaseDashboardPage.navigateToCase(caseId);
        });
        await test.step('Send consent order', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.sendConsentOrder);
          await sendOrderPage.navigateContinue();
          await sendOrderPage.navigateContinue();
          await checkYourAnswersPage.assertCheckYourAnswersPage({
            tableName: 'Check your answers',
            rows: [
              { cellItem: 'Who should receive this order?', value: 'Applicant - Frodo BagginsRespondent - Smeagol Gollum'}
            ]
          });
          await sendOrderPage.navigateSubmit();
          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.sendConsentOrder.listItem);
        });

        await test.step('Close case', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.closeCase);
          await closeCasePage.enterCloseDate({
            day: '01',
            month: '01',
            year: '2025'
          });
          await closeCasePage.navigateSubmit();
          await closeCasePage.enterEventSummary('Closing the case');
          await eventSummaryPage.navigateSubmit();

          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.closeCase.listItem);
        });
        await test.step('Sign out as caseworker', async () => {
          await manageCaseDashboardPage.signOut();
        });
      });

    test(
      'Contested - Consent Order application',
      { tag: ['@accessibility'] },
      async ({
        loginPage,
        manageCaseDashboardPage,
        natureOfApplicationPage,
        writtenAgreementPage,
        uploadOrderDocumentsPage,
        caseDetailsPage,
        createCaseSavingYourAnswersPage,
        checkYourAnswersPage,
        axeUtils
      }) => {

        const courtName = 'Coventry Combined Court Centre';
        const courtAddress = '140 Much Park Street, Coventry, CV1 2SN';
        const courtEmail: string = 'FRCBirmingham@justice.gov.uk';
        const courtPhone: string = '0300 123 5577';

        const caseId = await test.step('Create Form A case and issue application', async () => {
          return ContestedCaseFactory.createAndProcessFormACaseUpToIssueApplication();
        });
        const url = ContestedEvents.consentOrder.ccdCallback;

        await test.step('Sign in as caseworker and open case', async () => {
          await manageCaseDashboardPage.visit();
          await loginPage.loginCaseworker();
          await manageCaseDashboardPage.navigateToCase(caseId);
        });

        await test.step('Start consent order and complete nature of application', async () => {
          await caseDetailsPage.selectNextStep(ContestedEvents.consentOrder);

          await natureOfApplicationPage.selectNatureOfApplication();
          await natureOfApplicationPage.addConsentedPropertyAdjustmentDetails();
          await axeUtils.audit();
          await natureOfApplicationPage.navigateContinue(url, 2);
        });

        await test.step('Complete written agreement', async () => {
          await writtenAgreementPage.selectConsentOrder(true, false);
          await natureOfApplicationPage.navigateContinue(url, 3);
        });

        await test.step('Upload consent order', async () => {
          await uploadOrderDocumentsPage.uploadConsentOrder();
          await uploadOrderDocumentsPage.navigateContinue(url, 4);
        });

        await test.step('Upload joint D81', async () => {
          await uploadOrderDocumentsPage.selectAndUploadJointD81(true);
          await axeUtils.audit();
          await uploadOrderDocumentsPage.navigateContinue(url, 5);
        });

        await test.step('Upload pension document', async () => {
          await uploadOrderDocumentsPage.uploadPensionDocument('Form P1');
          await axeUtils.audit();
          await uploadOrderDocumentsPage.navigateContinue(url, 6);
        });

        await test.step('Upload divorce order', async () => {
          await uploadOrderDocumentsPage.uploadDivorceOrderDoc('Divorce order.pdf');
          await axeUtils.audit();
          await uploadOrderDocumentsPage.navigateContinue(url, 7);
        });


        await test.step('Upload variation order', async () => {
          await uploadOrderDocumentsPage.uploadVariationOrderDoc();
          await uploadOrderDocumentsPage.navigateContinue(url, 8);
        });

        await test.step('Verify selected court details', async () => {
          await createCaseSavingYourAnswersPage.checkSelectedCourtAddress(courtAddress);
          await createCaseSavingYourAnswersPage.checkSelectedCourtName(courtName);
          await createCaseSavingYourAnswersPage.checkSelectedCourtPhone(courtPhone);
          await createCaseSavingYourAnswersPage.checkSelectedCourtEmail(courtEmail);
          await axeUtils.audit();
          await createCaseSavingYourAnswersPage.navigateContinue();
        });

        await test.step('Submit consent order and verify case update', async () => {
          await checkYourAnswersPage.assertCheckYourAnswersPage(consentOrderTable);
          await createCaseSavingYourAnswersPage.navigateSubmit();

          await caseDetailsPage.checkHasBeenUpdated(ContestedEvents.consentOrder.listItem);
        });
      }
    );
  }
);
