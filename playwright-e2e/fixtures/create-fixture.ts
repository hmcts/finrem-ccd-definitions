import {test as base} from '@playwright/test';
import {SigninPage} from '../pages/SigninPage';
import {BlankPage} from '../pages/BlankPage.ts';
import {CommonActionsHelper} from '../pages/helpers/CommonActionsHelper';
import {SolicitorDetailsHelper} from '../pages/helpers/SolicitorDetailsHelper';

import {StartPage} from '../pages/events/create-case/StartPage';
import {CreateCasePage} from '../pages/events/create-case/CreateCasePage';
import {SolicitorDetailsPage} from '../pages/events/create-case/SolicitorDetailsPage';
import {DivorceDetailsPage} from '../pages/events/create-case/DivorceDetailsPage';
import {ApplicantDetailsPage} from '../pages/events/create-case/ApplicantDetailsPage';
import {RespondentRepresentedPage} from '../pages/events/create-case/RespondentRepresentedPage';
import {NatureOfApplicationPage} from '../pages/events/create-case/NatureOfApplicationPage';
import {PropertyAdjustmentPage} from '../pages/events/create-case/PropertyAdjustmentPage';
import {PeriodicalPaymentsPage} from '../pages/events/create-case/PeriodicalPaymentsPage';
import {WrittenAgreementPage} from '../pages/events/create-case/WrittenAgreementPage';
import {ChildWrittenAgreementPage} from '../pages/events/create-case/ChildWrittenAgreementPage';
import {FastTrackProcedurePage} from '../pages/events/create-case/FastTrackProcedurePage';
import {FinancialAssetsPage} from '../pages/events/create-case/FinancialAssetsPage';
import {FinancialRemedyCourtPage} from '../pages/events/create-case/FinancialRemedyCourtPage';
import {MiamQuestionPage} from '../pages/events/create-case/MiamQuestionPage';
import {MiamDetailsPage} from '../pages/events/create-case/MiamDetailsPage';
import {UploadOrderDocumentsPage} from '../pages/events/create-case/UploadOrderDocumentPage';
import {CaseDetailsPage} from '../pages/CaseDetailsPage';
import {RespondentDetailsPage} from '../pages/events/create-case/RespondentDetailsPage';
import {CreateCaseCheckYourAnswersPage} from '../pages/events/create-case/CreateCaseCheckYourAnswersPage';
import {ManageCaseDashboardPage} from '../pages/ManageCaseDashboardPage';
import {HwfApplicationAcceptedPage} from '../pages/events/hwf-application-accepted/HwfApplicationAcceptedPage';
import {SendOrderPage} from '../pages/events/send-order/SendOrderPage';
import {IssueApplicationPage} from '../pages/events/issue-application/IssueApplicationPage';
import {ApproveApplicationPage} from '../pages/events/approve-order/ApproveApplicationPage';
import {CaseSubmissionPage} from '../pages/events/application-payment-submission/CaseSubmissionPage';
import {SolicitorAuthPage} from '../pages/events/application-payment-submission/SolicitorAuthPage';
import {HelpWithFeesPage} from '../pages/events/application-payment-submission/HelpWithFeesPage';
import {PaymentPage} from '../pages/events/application-payment-submission/PaymentPage';
import {OrderSummaryPage} from '../pages/events/application-payment-submission/OrderSummaryPage';
import {ExpressCaseEnrolledPage} from '../pages/events/create-case/ExpressCaseEnrolledPage';
import {UpdateContactDetailsPage} from '../pages/events/update-contact-details/UpdateContactDetailsPage';
import {CreateCaseSavingYourAnswersPage} from '../pages/events/create-case/CreateCaseSavingYourAnswersPage';
import {
  AmendFormAApplicationDetailsPage
} from '../pages/events/amend-application-details/AmendFormAApplicationDetailsPage';
import {ExpressCasePage} from '../pages/events/amend-application-details/ExpressCasePage';
import {ManageExpressCasePage} from '../pages/events/manage-express-case/ManageExpressCasePage';
import {
  AmendPaperApplicationDetailsPage
} from '../pages/events/amend-application-details/AmendPaperApplicationDetailsPage';
import {GiveAllocationDirectionsPage} from '../pages/events/give-allocation-directions/GiveAllocationDirectionPage';
import {
  AllocationDirectionsCourtSelectionPage
} from '../pages/events/give-allocation-directions/AllocationDirectionsCourtSelectionPage';
import {CreateFlagPage} from '../pages/events/create-flag/CreateFlagPage';
import {ChildrensDetailsPage} from '../pages/events/create-case/ChildrensDetailsPage';
import {CreateGeneralApplicationPage} from '../pages/events/create-general-application/CreateGeneralApplicationPage';
import {ManageFlagPage} from '../pages/events/manage-flag/ManageFlagPage';
import {
  GeneralApplicationDirectionsPage
} from '../pages/events/general-application-directions/GeneralApplicationDirectionsPage';
import {UploadDraftOrdersPage} from '../pages/events/upload-draft-orders/UploadDraftOrdersPage';
import {ManageHearingPage} from '../pages/events/manage-hearings/ManageHearing';
import {ManageCaseDocumentsPage} from '../pages/events/manage-case-documents/ManageCaseDocumentsPage';
import {CheckYourAnswersPage} from '../pages/CheckYourAnswersPage';
import {AddNotePage} from '../pages/events/add-note/AddNotePage';
import {AllocateToJudgePage} from '../pages/events/allocate-to-judge/AllocateToJudgePage';
import {EventSummaryPage} from '../pages/events/EventSummaryPage';
import {RefundPage} from '../pages/events/refund/RefundPage';
import {ManageBarristerPage} from '../pages/events/manage-barrister/ManageBarristerPage';
import {PrepareForHearingPage} from '../pages/events/prepare-for-hearing/PrepareForHearingPage.ts';
import {CreateGeneralOrderPage} from '../pages/events/create-general-order/CreateGeneralOrderPage.ts';
import {ContestedSendOrderPage} from '../pages/events/send-order/ContestedSendOrderPage.ts';
import {ManageIntervenerPage} from '../pages/events/manage-intervener/ManageIntervenerPage.ts';
import {CaseListPage} from '../pages/CaseListPage.ts';
import {ReferToJudgeApplicationPage} from '../pages/events/refer-to-judge-application/ReferToJudgeApplicationPage.ts';
import {
  GeneralApplicationOutcomePage
} from '../pages/events/general-application-outcome/GeneralApplicationOutcomePage.ts';
import {ApproveOrderPage} from '../pages/events/approve-order/ApproveOrderPage.ts';
import {CreateGeneralEmailPage} from '../pages/events/create-general-email/CreateGeneralEmailPage.ts';
import {SubmitUploadedCaseFilesPage} from '../pages/events/submit-uploaded-case-files/SubmitUploadedCaseFilesPage.ts';
import {UnprocessedApprovedOrdersPage} from '../pages/events/process-order/UnprocessedApprovedOrdersPage.ts';
import {ProcessOrderHearingDetailsPage} from '../pages/events/process-order/ProcessOrderHearingDetailsPage.ts';
import {ConsentApplicationApprovedPage} from '../pages/events/consent-application/ConsentApplicationApprovedPage.ts';
import {ConsentOrderNotApprovedPage} from '../pages/events/consent-application/ConsentOrderNotApprovedPage.ts';
import {UploadApprovedOrderPage} from '../pages/events/upload-approved-order/UploadApprovedOrderPage.ts';
import {NoticeOfChangePage} from '../pages/NoticeOfChangePage.ts';
import {JudgeUploadApprovedOrderPage} from '../pages/events/judge-upload-approved-order/JudgeUploadApprovedOrderPage.ts';
import {RemoveCaseDocumentPage} from '../pages/events/remove-case-document/RemoveCaseDocumentPage.ts';
import { StopRepresentingClientPage } from '../pages/events/stop-representing-client/StopRepresentingClientPage.ts';
import { CloseCasePage } from '../pages/events/close-case/CloseCasePage.ts';
import { AssignToJudgeFromRespondToOrderPage } from '../pages/events/assign-to-judge/AssignToJudgeFromRespondToOrderPage.ts';
import { TaskUiChecks } from '../pages/WAtasks/TaskUiChecks.ts';
import { CreateGeneralLetterPage } from '../pages/events/create-general-letter/CreateGeneralLetterPage.ts';
import { ListForHearingPage } from '../pages/events/list-for-hearing/ListForHearingPage.ts';
import { CaseHistoryPage } from '../pages/CaseHistoryPage.ts';
import { JudgeSession } from '../pages/WAtasks/JudgeSession.ts';
import { GlobalSearchPage } from '../pages/GlobalSearchPage.ts';
import { ReviewApplicationTask } from '../pages/WAtasks/ReviewApplicationTask.ts';
import { AttachScannedDocumentsPage } from '../pages/events/attach-scanned-doc/AttachScannedDocumentsPage.ts';
import { HwfFeeAccountDebitedPage } from '../pages/events/hwf-fee-account-debited/HwfFeeAccountDebitedPage.ts';
import { AmendFinalOrderPage } from '../pages/events/amend-final-order/AmendFinalOrderPage.ts';
import {ApplicationNotApprovedPage} from '../pages/events/application-not-approved/ApplicationNotApproved.ts';

const commonActionsHelper = new CommonActionsHelper();
const solicitorDetailsHelper = new SolicitorDetailsHelper();

type CreateFixtures = {
  blankPage: BlankPage;
  loginPage: SigninPage;
  createCasePage: CreateCasePage;
  startPage: StartPage;
  solicitorDetailsPage: SolicitorDetailsPage;
  divorceDetailsPage: DivorceDetailsPage;
  applicantDetailsPage: ApplicantDetailsPage;
  childrensDetailsPage: ChildrensDetailsPage;
  respondentDetailsPage: RespondentDetailsPage
  respondentRepresentedPage: RespondentRepresentedPage;
  natureOfApplicationPage: NatureOfApplicationPage;
  propertyAdjustmentPage: PropertyAdjustmentPage;
  periodicalPaymentsPage: PeriodicalPaymentsPage;
  writtenAgreementPage: WrittenAgreementPage;
  childWrittenAgreementPage: ChildWrittenAgreementPage;
  fastTrackProcedurePage: FastTrackProcedurePage;
  financialAssetsPage: FinancialAssetsPage;
  financialRemedyCourtPage: FinancialRemedyCourtPage;
  miamQuestionPage: MiamQuestionPage;
  miamDetailsPage: MiamDetailsPage;
  uploadOrderDocumentsPage: UploadOrderDocumentsPage;
  caseDetailsPage: CaseDetailsPage;
  createCaseCheckYourAnswersPage: CreateCaseCheckYourAnswersPage;
  manageCaseDashboardPage: ManageCaseDashboardPage;
  solicitorAuthPage: SolicitorAuthPage;
  helpWithFeesPage: HelpWithFeesPage;
  paymentPage: PaymentPage;
  orderSummaryPage: OrderSummaryPage;
  caseSubmissionPage: CaseSubmissionPage;
  hwfApplicationAcceptedPage: HwfApplicationAcceptedPage;
  hwfFeeAccountDebitedPage: HwfFeeAccountDebitedPage;
  issueApplicationPage: IssueApplicationPage;
  approveApplicationPage: ApproveApplicationPage;
  sendOrderPage: SendOrderPage;
  expressCaseEnrolledPage: ExpressCaseEnrolledPage;
  updateContactDetailsPage: UpdateContactDetailsPage;
  createCaseSavingYourAnswersPage: CreateCaseSavingYourAnswersPage;
  amendFormAApplicationDetailsPage: AmendFormAApplicationDetailsPage;
  expressCasePage: ExpressCasePage;
  manageExpressCasePage: ManageExpressCasePage;
  allocationDirectionsCourtSelectionPage: AllocationDirectionsCourtSelectionPage;
  giveAllocationDirectionsPage: GiveAllocationDirectionsPage;
  amendPaperApplicationDetailsPage: AmendPaperApplicationDetailsPage;
  createFlagPage: CreateFlagPage;
  createGeneralApplicationPage: CreateGeneralApplicationPage;
  manageFlagPage: ManageFlagPage;
  generalApplicationDirectionsPage: GeneralApplicationDirectionsPage;
  uploadDraftOrdersPage: UploadDraftOrdersPage;
  unprocessedApprovedOrdersPage: UnprocessedApprovedOrdersPage;
  processOrderHearingDetailsPage: ProcessOrderHearingDetailsPage;
  manageCaseDocumentsPage: ManageCaseDocumentsPage;
  manageHearingPage: ManageHearingPage;
  checkYourAnswersPage: CheckYourAnswersPage;
  addNotePage: AddNotePage;
  allocateToJudgePage: AllocateToJudgePage;
  eventSummaryPage: EventSummaryPage;
  refundPage: RefundPage;
  manageBarristerPage: ManageBarristerPage;
  prepareForHearingPage: PrepareForHearingPage;
  createGeneralOrderPage: CreateGeneralOrderPage;
  contestedSendOrderPage: ContestedSendOrderPage;
  manageIntervenersPage: ManageIntervenerPage;
  caseListPage: CaseListPage;
  referToJudgeApplicationPage: ReferToJudgeApplicationPage;
  generalApplicationOutcomePage: GeneralApplicationOutcomePage;
  approvedOrderPage: ApproveOrderPage;
  createGeneralEmailPage: CreateGeneralEmailPage;
  submitUploadedCaseFilesPage : SubmitUploadedCaseFilesPage;
  consentApplicationApprovePage: ConsentApplicationApprovedPage;
  consentOrderNotApprovedPage: ConsentOrderNotApprovedPage;
  uploadApprovedOrderPage: UploadApprovedOrderPage;
  noticeOfChangePage: NoticeOfChangePage;
  judgeUploadApprovedOrderPage: JudgeUploadApprovedOrderPage;
  stopRepresentingClientPage: StopRepresentingClientPage;
  removeCaseDocumentPage: RemoveCaseDocumentPage;
  closeCasePage: CloseCasePage;
  assignToJudgeFromRespondToOrderPage: AssignToJudgeFromRespondToOrderPage;
  createGeneralLetterPage: CreateGeneralLetterPage;
  listForHearingPage: ListForHearingPage;
  caseHistoryPage: CaseHistoryPage;
  taskUiChecks: TaskUiChecks;
  judgeSession: JudgeSession;
  globalSearchPage: GlobalSearchPage;
  reviewApplicationTask: ReviewApplicationTask;
  attachScannedDocumentsPage: AttachScannedDocumentsPage;
  amendFinalOrderPage: AmendFinalOrderPage;
  applicationNotApprovedPage: ApplicationNotApprovedPage;
};

export const test = base.extend<CreateFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new SigninPage(page));
  },
  blankPage: async ({ page }, use) => {
    await use(new BlankPage(page));
  },
  createCasePage: async ({ page }, use) => {
    await use(new CreateCasePage(page));
  },
  startPage: async ({ page }, use) => {
    await use(new StartPage(page));
  },
  solicitorDetailsPage: async ({ page }, use) => {
    await use(new SolicitorDetailsPage(page, commonActionsHelper, solicitorDetailsHelper));
  },
  divorceDetailsPage: async ({ page }, use) => {
    await use(new DivorceDetailsPage(page, commonActionsHelper));
  },
  applicantDetailsPage: async ({ page }, use) => {
    await use(new ApplicantDetailsPage(page, commonActionsHelper));
  },
  childrensDetailsPage: async ({ page }, use) => {
    await use(new ChildrensDetailsPage(page, commonActionsHelper));
  },
  respondentDetailsPage: async ({ page }, use) => {
    await use(new RespondentDetailsPage(page, commonActionsHelper));
  },
  respondentRepresentedPage: async ({ page }, use) => {
    await use(new RespondentRepresentedPage(page, commonActionsHelper, solicitorDetailsHelper));
  },
  natureOfApplicationPage: async ({ page }, use) => {
    await use(new NatureOfApplicationPage(page));
  },
  propertyAdjustmentPage: async ({ page }, use) => {
    await use(new PropertyAdjustmentPage(page));
  },
  periodicalPaymentsPage: async ({ page }, use) => {
    await use(new PeriodicalPaymentsPage(page));
  },
  writtenAgreementPage: async ({ page }, use) => {
    await use(new WrittenAgreementPage(page));
  },
  childWrittenAgreementPage: async ({ page }, use) => {
    await use(new ChildWrittenAgreementPage(page));
  },
  fastTrackProcedurePage: async ({ page }, use) => {
    await use(new FastTrackProcedurePage(page));
  }, 
  financialAssetsPage: async ({ page }, use) => {
    await use(new FinancialAssetsPage(page));
  },
  financialRemedyCourtPage: async ({ page }, use) => {
    await use(new FinancialRemedyCourtPage(page));
  },
  miamQuestionPage: async ({ page }, use) => {
    await use(new MiamQuestionPage(page));
  },
  miamDetailsPage: async ({ page }, use) => {
    await use(new MiamDetailsPage(page, commonActionsHelper));
  },
  uploadOrderDocumentsPage: async ({ page }, use) => {
    await use(new UploadOrderDocumentsPage(page, commonActionsHelper));
  },
  caseDetailsPage: async ({ page }, use) => {
    await use(new CaseDetailsPage(page));
  },
  createCaseCheckYourAnswersPage: async ({ page }, use) => {
    await use(new CreateCaseCheckYourAnswersPage(page));
  }, 
  manageCaseDashboardPage: async ({ page }, use) => {
    await use(new ManageCaseDashboardPage(page));
  },
  solicitorAuthPage: async ({ page }, use) => {
    await use(new SolicitorAuthPage(page));
  },
  helpWithFeesPage: async ({ page }, use) => {
    await use(new HelpWithFeesPage(page));
  },
  paymentPage: async ({ page }, use) => {
    await use(new PaymentPage(page));
  },
  orderSummaryPage: async ({ page }, use) => {
    await use(new OrderSummaryPage(page));
  },
  caseSubmissionPage: async ({ page }, use) => {
    await use(new CaseSubmissionPage(page));
  },
  hwfApplicationAcceptedPage: async ({ page }, use) => {
    await use(new HwfApplicationAcceptedPage(page));
  },
  hwfFeeAccountDebitedPage:async ({ page }, use) => {
    await use(new HwfFeeAccountDebitedPage(page));
  },
  issueApplicationPage: async ({ page }, use) => {
    await use(new IssueApplicationPage(page));
  },
  approveApplicationPage: async ({ page }, use) => {
    await use(new ApproveApplicationPage(page, commonActionsHelper));
  },
  sendOrderPage: async ({ page }, use) => {
    await use(new SendOrderPage(page, commonActionsHelper));
  },
  expressCaseEnrolledPage: async ({ page }, use) => {
    await use(new ExpressCaseEnrolledPage(page));
  },
  updateContactDetailsPage: async ({ page }, use) => {
    await use(new UpdateContactDetailsPage(page));
  },
  createCaseSavingYourAnswersPage: async ({ page }, use) => {
    await use(new CreateCaseSavingYourAnswersPage(page));
  },
  amendFormAApplicationDetailsPage: async ({ page }, use) => {
    await use(new AmendFormAApplicationDetailsPage(page));
  },
  expressCasePage: async ({ page }, use) => {
    await use(new ExpressCasePage(page));
  },
  manageExpressCasePage: async ({ page }, use) => {
    await use(new ManageExpressCasePage(page));
  },
  allocationDirectionsCourtSelectionPage: async ({ page }, use) => {
    await use(new AllocationDirectionsCourtSelectionPage(page));
  }, 
  giveAllocationDirectionsPage: async ({ page }, use) => {
    await use(new GiveAllocationDirectionsPage(page));
  },
  amendPaperApplicationDetailsPage: async ({ page }, use) => {
    await use(new AmendPaperApplicationDetailsPage(page));
  },
  createFlagPage: async ({ page }, use) => {
    await use(new CreateFlagPage(page));
  },
  createGeneralApplicationPage: async ({ page }, use) => {
    await use(new CreateGeneralApplicationPage(page, commonActionsHelper));
  },
  manageFlagPage: async ({ page }, use) => {
    await use(new ManageFlagPage(page));
  },
  generalApplicationDirectionsPage: async ({ page }, use) => {
    await use(new GeneralApplicationDirectionsPage(page, commonActionsHelper));
  },
  uploadDraftOrdersPage: async ({ page }, use) => {
    await use(new UploadDraftOrdersPage(page, commonActionsHelper));
  },
  unprocessedApprovedOrdersPage: async ({ page }, use) => {
    await use(new UnprocessedApprovedOrdersPage(page));
  },
  processOrderHearingDetailsPage: async ({ page }, use) => {
    await use(new ProcessOrderHearingDetailsPage(page, commonActionsHelper));
  },
  manageCaseDocumentsPage: async ({ page }, use) => {
    await use(new ManageCaseDocumentsPage(page, commonActionsHelper));
  },
  manageHearingPage: async ({ page }, use) => {
    await use(new ManageHearingPage(page, commonActionsHelper));
  },
  checkYourAnswersPage: async ({ page }, use) => {
    await use(new CheckYourAnswersPage(page));
  },
  addNotePage: async ({ page }, use) => {
    await use(new AddNotePage(page));
  },
  allocateToJudgePage: async ({ page }, use) => {
    await use(new AllocateToJudgePage(page, commonActionsHelper));
  },
  eventSummaryPage: async ({ page }, use) => {
    await use(new EventSummaryPage(page));
  },
  refundPage: async ({ page }, use) => {
    await use(new RefundPage(page));
  },
  manageBarristerPage: async ({ page }, use) => {
    await use(new ManageBarristerPage(page));
  },
  prepareForHearingPage: async ({ page }, use) => {
    await use(new PrepareForHearingPage(page));
  },
  createGeneralOrderPage: async ({ page }, use) => {
    await use(new CreateGeneralOrderPage(page, commonActionsHelper));
  },
  contestedSendOrderPage: async ({ page }, use) => {
    await use(new ContestedSendOrderPage(page));
  },
  manageIntervenersPage: async ({ page }, use) => {
    await use(new ManageIntervenerPage(page, solicitorDetailsHelper));
  },
  caseListPage: async ({ page }, use) => {
    await use(new CaseListPage(page));
  },
  referToJudgeApplicationPage: async ({ page }, use) => {
    await use(new ReferToJudgeApplicationPage(page));
  },
  generalApplicationOutcomePage: async ({ page }, use) => {
    await use(new GeneralApplicationOutcomePage(page));
  },
  approvedOrderPage: async ({ page }, use) => {
    await use(new ApproveOrderPage(page , commonActionsHelper));
  },
  createGeneralEmailPage: async ({ page }, use) => {
    await use(new CreateGeneralEmailPage(page, commonActionsHelper));
  },
  submitUploadedCaseFilesPage: async ({ page }, use) => {
    await use(new SubmitUploadedCaseFilesPage(page));
  },
  consentApplicationApprovePage: async ({ page }, use) => {
    await use(new ConsentApplicationApprovedPage(page, commonActionsHelper));
  },
  consentOrderNotApprovedPage: async ({ page }, use) => {
    await use(new ConsentOrderNotApprovedPage(page));
  },
  uploadApprovedOrderPage: async ({ page }, use) => {
    await use(new UploadApprovedOrderPage(page, commonActionsHelper));
  },
  noticeOfChangePage: async ({ page }, use) => {
    await use(new NoticeOfChangePage(page, commonActionsHelper));
  },
  judgeUploadApprovedOrderPage: async ({ page }, use) => {
    await use(new JudgeUploadApprovedOrderPage(page, commonActionsHelper));
  },
  removeCaseDocumentPage: async ({ page }, use) => {
    await use(new RemoveCaseDocumentPage(page));
  },
  stopRepresentingClientPage: async ({ page }, use) => {
    await use(new StopRepresentingClientPage(page));
  },
  closeCasePage: async ({ page }, use) => {    
    await use(new CloseCasePage(page, commonActionsHelper));
  },
  assignToJudgeFromRespondToOrderPage: async ({ page }, use) => {
    await use(new AssignToJudgeFromRespondToOrderPage(page, commonActionsHelper));
  },
  createGeneralLetterPage: async ({ page }, use) => {
    await use(new CreateGeneralLetterPage(page));
  },
  listForHearingPage: async ({ page }, use) => {
    await use(new ListForHearingPage(page, commonActionsHelper));
  },
  caseHistoryPage: async ({ page }, use) => {
    await use(new CaseHistoryPage(page));
  },
  taskUiChecks: async ({ page }, use) => {
    await use(new TaskUiChecks(page));
  },
  judgeSession: async ({ page, loginPage, manageCaseDashboardPage }, use) => {
    await use(new JudgeSession(page, loginPage, manageCaseDashboardPage));
  },
  globalSearchPage: async ({ page }, use) => {
    await use(new GlobalSearchPage(page));
  },
  reviewApplicationTask: async ({
    page,
    taskUiChecks,
    caseDetailsPage,
    approveApplicationPage,
    consentOrderNotApprovedPage
  }, use) => {
    await use(new ReviewApplicationTask(
      page,
      taskUiChecks,
      caseDetailsPage,
      approveApplicationPage,
      consentOrderNotApprovedPage
    ));
  },
  attachScannedDocumentsPage: async ({ page }, use) => {
    await use(new AttachScannedDocumentsPage(page));
  },
  amendFinalOrderPage: async ({ page }, use) => {
    await use(new AmendFinalOrderPage(page));
  },
  applicationNotApprovedPage: async ({ page }, use): Promise<void> => {
    await use(new ApplicationNotApprovedPage(page));
  }
});
