import { ccdApi } from '../../../fixtures/fixtures';
import config from '../../../config/config';
import { ConsentedEvents, CaseType, PayloadPath } from '../../../config/case-data';
import { DateHelper } from '../../DateHelper';
import { envTestData } from '../../test_data/EnvTestDataConfig';
import { DocumentClient } from '../DocumentClient';
import type {ReplacementAction} from '../../../types/replacement-action.ts';

export class ConsentedEventApi {

  private static async updateCaseWorkerSteps(
    caseId: string,
    steps: { event: string; payload?: string }[],
    { email, password }: { email: string; password: string } = config.caseWorker
  ): Promise<void> {
    for (const step of steps) {
      await ccdApi.updateCaseInCcd(
        email,
        password,
        caseId,
        CaseType.Consented,
        step.event,
        step.payload || ''
      );
    }
  }

  static async solicitorSubmitCase(caseId: string) {
    await ccdApi.updateCaseInCcd(
      config.applicant_solicitor.email,
      config.applicant_solicitor.password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.applicationPaymentSubmission.ccdCallback,
      PayloadPath.Consented.applicationPaymentSubmission
    );
  }

  // Submits the case paying by fee account (PBA) instead of Help With Fees.
  static async solicitorSubmitCaseWithFeeAccount(caseId: string) {
    await ccdApi.updateCaseInCcd(
      config.applicant_solicitor.email,
      config.applicant_solicitor.password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.applicationPaymentSubmission.ccdCallback,
      PayloadPath.Consented.applicationPaymentSubmission,
      [
        { action: 'insert', key: 'helpWithFeesQuestion', value: 'No' },
        { action: 'delete', key: 'HWFNumber' },
        { action: 'insert', key: 'PBANumber', value: envTestData.PBA_NUMBER },
        { action: 'insert', key: 'PBAreference', value: 'Reference' },
        { action: 'insert', key: 'amountToPay', value: '6200' },
        { action: 'insert', key: 'orderSummary.PaymentTotal', value: '6200' },
        { action: 'insert', key: 'orderSummary.Fees[0].value.FeeAmount', value: '6200' },
        { action: 'insert', key: 'orderSummary.Fees[0].value.FeeVersion', value: '6' }
      ]
    );
  }

  static async caseWorkerAttachScannedDocuments(
    caseId: string,
    supplementaryEvidenceHandled: boolean
  ): Promise<void> {
    await ccdApi.updateCaseInCcdFromJSONObject(
      config.caseWorker.email,
      config.caseWorker.password,
      caseId,
      CaseType.Consented,
      'attachScannedDocs',
      { evidenceHandled: supplementaryEvidenceHandled ? 'Yes' : 'No' }
    );
  }

  static async caseWorkerHWFDecisionMade(caseId: string) {
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.hwfDecisionMade.ccdCallback}
    ]);
  }

  static async caseWorkerHwfFeeAccountDebited(caseId: string) {
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.hwfFeeAccountDebited.ccdCallback}
    ]);
  }

  static async caseWorkerIssueApplication(caseId: string) {
    await this.caseWorkerHWFDecisionMade(caseId);
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.issueApplication.ccdCallback, payload: PayloadPath.Consented.issueApplication }
    ]);
  }

  static async ctscAdminIssueSubmittedApplication(caseId: string): Promise<void> {
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.issueApplication.ccdCallback, payload: PayloadPath.Consented.issueApplication }
    ], config.ctsc_admin);
  }

  // With otherReason, the order is refused with only the Other reason ticked and its text box filled in.
  // Without it, the payload's reason is used.
  static async judgeRefuseOrder(caseId: string, otherReason?: string): Promise<void> {
    const reasonReplacements: ReplacementAction[] = otherReason
      ? [
        { action: 'delete', key: 'orderRefusalOnScreen.orderRefusalV2' },
        { action: 'insert', key: 'orderRefusalOnScreen.orderRefusalV2[0]', value: 'Other (please specify)' },
        { action: 'insert', key: 'orderRefusalOnScreen.orderRefusalOther', value: otherReason }
      ]
      : [];
    await ccdApi.updateCaseInCcd(
      config.judge.email,
      config.judge.password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.orderRefusal.ccdCallback,
      PayloadPath.Consented.orderRefusal,
      [
        {
          action: 'insert',
          key: 'orderRefusalOnScreen.orderRefusalDate',
          value: DateHelper.getCurrentDate()
        },
        ...reasonReplacements
      ]
    );
  }

  // The amended consent order is a new upload, so it belongs to this case only.
  static async solicitorRespondToOrder(caseId: string): Promise<void> {
    const { email, password } = config.applicant_solicitor;
    const amendedConsentOrder = await new DocumentClient(email, password)
      .uploadCaseDocument(CaseType.Consented, 'amended-consent-order.pdf');
    await ccdApi.updateCaseInCcd(
      email,
      password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.respondToOrder.ccdCallback,
      PayloadPath.Consented.respondToOrder,
      [],
      amendedConsentOrder
    );
  }

  static async caseWorkerAwaitingInformation(caseId: string) {
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.awaitingInformation.ccdCallback }
    ]);
  }

  static async solicitorUploadDocument(caseId: string): Promise<string> {
    const response = await ccdApi.updateCaseInCcd(
      config.applicant_solicitor.email,
      config.applicant_solicitor.password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.solicitorUploadDocument.ccdCallback,
      PayloadPath.Consented.solicitorUploadDocument,
      [
        {
          action: 'insert',
          key: 'solUploadDocuments[0].value.DocumentDateAdded',
          value: DateHelper.getCurrentDate()
        }
      ],
      undefined,
      true
    );
    return response.state;
  }

  static async caseworkerCreateFlag(caseId: string) {
    await this.caseWorkerIssueApplication(caseId);
    await this.updateCaseWorkerSteps(caseId, [
      { event: ConsentedEvents.createFlag.ccdCallback , payload: PayloadPath.Consented.createFlag }
    ]);
  }

  /**
   * Takes a refused case (Consent Order Not Approved) back to the judge:
   * the solicitor's Respond To Order, then Assign To Judge, which creates the
   * Review Application task again (the re-review).
   * Expects the case in awaitingResponse: the refusal callback moves it there
   * directly, so Send Order (orderMade only) is not part of this flow.
   */
  static async returnRefusedOrderToJudge(caseId: string): Promise<void> {
    await this.solicitorRespondToOrder(caseId);
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ConsentedEvents.assignToJudgeFromRespondToOrder.ccdCallback,
        payload: PayloadPath.Consented.assignToJudgeFromRespondToOrder
      }
    ]);
  }

  static async caseworkerUploadApprovedOrder(caseId: string) {
    const pensionDocumentReplacements: ReplacementAction[] = [
      { action: 'replace', key: 'natureOfApplication2[1]', value: 'Pension Sharing Order' },
      { action: 'insert', key: 'pensionCollection[0].value.typeOfDocument', value: 'Form P1' },
      {
        action: 'insert',
        key: 'pensionCollection[0].value.uploadedDocument.document_url',
        value: envTestData.DOCUMENT_URL
      },
      {
        action: 'insert',
        key: 'pensionCollection[0].value.uploadedDocument.document_binary_url',
        value: envTestData.DOCUMENT_BINARY_URL
      },
      { action: 'insert', key: 'pensionCollection[0].value.uploadedDocument.document_filename', value: 'form-p1.pdf' },
      { action: 'insert', key: 'orderDirectionDate', value: DateHelper.getCurrentDate() }
    ];

    await ccdApi.updateCaseInCcd(
      config.ctsc_admin.email,
      config.ctsc_admin.password,
      caseId,
      CaseType.Consented,
      ConsentedEvents.uploadApprovedOrder.ccdCallback,
      PayloadPath.Consented.uploadApprovedOrder,
      pensionDocumentReplacements,
      undefined,
      true
    );
  }
}
