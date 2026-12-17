export enum UserType {
  CaseWorker = 'caseWorker',
  SuperCaseWorker = 'superCaseWorker',
  Judge = 'judge'
}
import fs from 'fs';
import { ccdApi } from '../../../fixtures/fixtures';
import config from '../../../config/config';
import { ContestedEvents, CaseType, PayloadPath } from '../../../config/case-data';
import { ReplacementAction } from '../../../types/replacement-action';
import { ADD_A_HEARING, APPLICATION_ISSUE_DATE, APPROVE_ORDERS_DATA, ISSUE_APPLICATION, PROCESS_ORDER_DATA } from '../../PayloadMutator';
import { DateHelper } from '../../DateHelper';
import { DocumentClient } from '../DocumentClient';

export class ContestedEventApi {

  private static async updateCaseWorkerSteps(
    caseId: string,
    steps: {
    event: string;
    payload?: string;
    replacements?: ReplacementAction[];
    uniqueDocument?: boolean;
  }[]
  ): Promise<any> {
    let response;

    for (const step of steps) {
      const caseDocument = step.uniqueDocument
        ? await new DocumentClient(
          config.caseWorker.email,
          config.caseWorker.password
        ).uploadCaseDocument(CaseType.Contested)
        : undefined;

      response = await ccdApi.updateCaseInCcd(
        config.caseWorker.email,
        config.caseWorker.password,
        caseId,
        CaseType.Contested,
        step.event,
        step.payload || '',
        step.replacements || [],
        caseDocument
      );
    }

    return response;
  }

  private static async updateSuperCaseWorkerSteps(
    caseId: string,
    steps: { event: string; payload?: string; replacements?: ReplacementAction[] }[]
  ): Promise<any> {
    let response;
    for (const step of steps) {
      response = await ccdApi.updateCaseInCcd(
        config.superCaseWorker.email,
        config.superCaseWorker.password,
        caseId,
        CaseType.Contested,
        step.event,
        step.payload || '',
        step.replacements || []
      );
    }
    return response;
  }

  private static async updateSolicitorSteps(
    caseId: string,
    steps: { event: string; payload?: string; replacements?: ReplacementAction[] }[]
  ): Promise<any> {
    let response;
    for (const step of steps) {
      response = await ccdApi.updateCaseInCcd(
        config.applicant_solicitor.email,
        config.applicant_solicitor.password,
        caseId,
        CaseType.Contested,
        step.event,
        step.payload || '',
        step.replacements || []
      );
    }
    return response;
  }

  private static async updateIntervenerSteps(
    caseId: string,
    steps: { event: string; payload?: string; replacements?: ReplacementAction[] }[]
  ): Promise<any> {
    let response;
    for (const step of steps) {
      response = await ccdApi.updateCaseInCcd(
        config.applicant_intervener.email,
        config.applicant_intervener.password,
        caseId,
        CaseType.Contested,
        step.event,
        step.payload || '',
        step.replacements || []
      );
    }
  }

  static async updateStepsFromJson(
    caseId: string,
    userType: UserType,
    steps: { event: string; jsonObject?: string }[]
  ): Promise<any> {
    let creds;
    switch (userType) {
    case UserType.SuperCaseWorker:
      creds = config.superCaseWorker;
      break;
    case UserType.Judge:
      creds = config.judge;
      break;
    case UserType.CaseWorker:
    default:
      creds = config.caseWorker;
    }
    const { email, password } = creds;
    for (const step of steps) {
      await ccdApi.updateCaseInCcdFromJSONObject(
        email,
        password,
        caseId,
        CaseType.Contested,
        step.event,
        step.jsonObject || ''
      );
    }
  }

  static async updateCaseWithJson(
    caseId: string,
    event: string,
    jsonObject: string,
    userType: UserType
  ): Promise<void> {
    await this.updateStepsFromJson(caseId, userType, [
      {
        event,
        jsonObject
      }
    ]);
  }

  private static async progressCaseToState(
    caseId: string,
    event: string,
    payloadPath: string,
    modifications: any[] = [],
    userType: UserType = UserType.CaseWorker
  ): Promise<void> {
    const jsonObject = await ContestedEventApi.createUpdatedJsonObjectFromFile(
      payloadPath,
      modifications
    );
    await this.updateCaseWithJson(caseId, event, jsonObject, userType);
  }

  /**
   * Loads a JSON file, applies the given modifications, and returns an updated JSON object.
   *
   * @param filePath - Path to the JSON file
   * @param dataModifications - How the JSON needs changing
   * @returns Updated json as an object
   */
  static async createUpdatedJsonObjectFromFile(
    filePath: string,
    dataModifications: ReplacementAction[]
  ): Promise<string> {
    const fileContent = fs.readFileSync(filePath, 'utf8');
    const json = JSON.parse(fileContent);
    ccdApi.makeModifications(dataModifications, json);
    return json;
  }

  static async solicitorSubmitFormACase(caseId: string) {
    await ccdApi.updateCaseInCcd(
      config.applicant_solicitor.email,
      config.applicant_solicitor.password,
      caseId,
      CaseType.Contested,
      ContestedEvents.applicationPaymentSubmission.ccdCallback,
      PayloadPath.Contested.formASubmit
    );
  }

  static async caseWorkerManualPayment(caseId: string) {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.manualPayment.ccdCallback,
        payload: PayloadPath.Contested.manualPayment
      }
    ]);
  }

  /**
   * Issues an application as a caseworker.
   * 1. Makes the HWF decision as a caseworker.
   * 2. If an `issueDate` is provided:
   *    - Modifies the issue application payload the `issueDate`, runs the `FR_issueApplication` event.
   * 3. If no `issueDate` is provided:
   *    - Runs the `FR_issueApplication` event with a static payload.
   *
   * @param caseId - The unique identifier for the case.
   * @param issueDate - Optional ISO date string (`YYYY-MM-DD`) for the issue application payload.
   * @param isFormACase - Default is true.  Required for Form A cases. Skip for Paper by passing false.
   */
  static async caseWorkerIssueApplication(
    caseId: string,
    isFormACase: boolean = true,
    issueDate?: string
  ) {
    if (isFormACase) {
      await this.caseWorkerHWFDecisionMade(caseId);
    } else {
      await this.caseWorkerManualPayment(caseId);
    }

    if (issueDate) {
      const issueApplicationJsonObject =
        await this.createUpdatedJsonObjectFromFile(
          PayloadPath.Contested.issueApplication,
          ISSUE_APPLICATION(issueDate)
        );

      await this.updateStepsFromJson(caseId, UserType.CaseWorker, [
        {
          event: ContestedEvents.issueApplication.ccdCallback,
          jsonObject: issueApplicationJsonObject
        }
      ]);
    } else {
      await this.updateCaseWorkerSteps(caseId, [
        {
          event: ContestedEvents.issueApplication.ccdCallback,
          payload: PayloadPath.Contested.issueApplication
        }
      ]);
    }
  }

  static async caseWorkerHWFDecisionMade(caseId: string) {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.hwfDecisionMade.ccdCallback,
        payload: PayloadPath.Contested.hwfDecisionMade
      }
    ]);
  }

  static async caseworkerAddsApplicantIntervener(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps( caseId, [
      {
        event: ContestedEvents.manageInterveners.ccdCallback,
        payload: PayloadPath.Contested.manageIntervenersAddApplicantInt
      }
    ]);
  }

  static async caseworkerAddsRespondentIntervener(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps( caseId, [
      {
        event: ContestedEvents.manageInterveners.ccdCallback,
        payload: PayloadPath.Contested.manageIntervenersAddRespondentInt
      }
    ]);
  }

  static async caseworkerAddsApplicantBarrister(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps( caseId, [
      {
        event: ContestedEvents.manageBarrister.ccdCallback,
        payload: PayloadPath.Contested.manageBarristerAddApplicantBarrister
      }
    ]);
  }

  static async caseworkerAddsRespondentBarrister(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps( caseId, [
      {
        event: ContestedEvents.manageBarrister.ccdCallback,
        payload: PayloadPath.Contested.manageBarristerAddRespondentBarrister
      }
    ]);
  }

  static async intervenerAddsIntervenerBarrister(
    caseId: string
  ): Promise<void> {
    await this.updateIntervenerSteps( caseId, [
      {
        event: ContestedEvents.manageBarrister.ccdCallback,
        payload: PayloadPath.Contested.manageBarristerAddIntervenerBarrister
      }
    ]);
  }

  static async caseWorkerProgressFormACaseToListing(
    caseId: string,
    issueDate?: string
  ) {
    await this.caseWorkerIssueApplication(caseId, true, issueDate);
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.progressToListing.ccdCallback,
        payload: PayloadPath.Contested.progressToListing
      }
    ]);
  }

  static async caseWorkerProgressPaperCaseToListing(
    caseId: string,
    issueDate?: string
  ) {
    await this.caseWorkerIssueApplication(caseId, false, issueDate);
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.progressToListing.ccdCallback,
        payload: PayloadPath.Contested.progressToListing
      }
    ]);
  }

  static async caseworkerAllocateToJudge(caseId: string) {
    await this.caseWorkerIssueApplication(caseId);
    await this.updateCaseWorkerSteps(caseId, [
      { event: ContestedEvents.allocateToJudge.ccdCallback }
    ]);
  }

  static async caseworkerConsentOrderApplication(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.consentOrder.ccdCallback,
        payload: PayloadPath.Contested.consentOrderApplication,
        uniqueDocument: true
      }
    ]);
  }

  static async caseworkerCreateGeneralOrderConsent(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.createGeneralOrderConsent.ccdCallback,
        payload: PayloadPath.Contested.generalOrderConsent,
        uniqueDocument: true
      }
    ]);
  }

  static async caseworkerRespondToConsentOrder(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.respondToConsentOrder.ccdCallback,
        payload: PayloadPath.Contested.respondToConsentOrder,
        uniqueDocument: true
      }
    ]);
  }

  static async caseworkerAssignToJudgeConsent(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.assignToJudgeConsent.ccdCallback
      }
    ]);
  }

  static async caseWorkerProgressToCreateGeneralApplication(
    caseId: string
  ): Promise<string> {
    const response = await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.createGeneralApplication.ccdCallback,
        payload: PayloadPath.Contested.generalApplicationCreate
      }
    ]);
    return response.case_data.appRespGeneralApplications[0].id;
  }

  static async generalApplicationReferToJudge(
    caseId: string,
    jsonObject: any[] = []
  ): Promise<void> {
    await this.progressCaseToState(
      caseId,
      ContestedEvents.generalApplicationReferToJudge.ccdCallback,
      PayloadPath.Contested.referToJudgeEmailIsNull,
      jsonObject
    );
  }

  static async generalApplicationOutcome(
    caseId: string,
    jsonObject: any[] = []
  ): Promise<void> {
    await this.progressCaseToState(
      caseId,
      ContestedEvents.generalApplicationOutcome.ccdCallback,
      PayloadPath.Contested.generalApplicationOutcomeOther,
      jsonObject
    );
  }

  static async generalApplicationDirections(
    caseId: string,
    jsonObject: any[] = []
  ): Promise<void> {
    await this.progressCaseToState(
      caseId,
      ContestedEvents.generalApplicationDirections.ccdCallback,
      PayloadPath.Contested.generalApplicationOldHearingRequiredYes,
      jsonObject
    );
  }

  static async approveOrders(
    caseId: string,
    jsonObject: any[] = []
  ): Promise<void> {
    await this.progressCaseToState(
      caseId,
      ContestedEvents.approveOrders.ccdCallback,
      PayloadPath.Contested.judiciaryBasicApproveOrders,
      jsonObject,
      UserType.Judge
    );
  }

  static async processOrderLegacy(
    caseId: string, 
    jsonObject: any[] = []
  ): Promise<void> {
    await this.progressCaseToState(
      caseId,
      ContestedEvents.processOrder.ccdCallback,
      PayloadPath.Contested.processOrderBasicTwoHearing,
      jsonObject
    );
  }

  static async agreedDraftOrderApplicant(
    caseId: string
  ): Promise<void> {
    await this.updateCaseWorkerSteps( caseId, [
      {
        event: ContestedEvents.uploadDraftOrders.ccdCallback,
        payload: PayloadPath.Contested.agreedDraftOrderApplicant
      }]);
  }

  static async caseworkerCreateFlag(caseId: string) {
    
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.createFlag.ccdCallback,
        payload: PayloadPath.Contested.createFlag
      }
    ]);
  }

  static async caseWorkerProcessOrderLegacy(
    caseId: string,
    dynamicDraftOrderInfo: {
      documentUrl: string;
      documentBinaryUrl: string;
      uploadTimestamp: string;
    }
  ): Promise<string> {
    // Generate the JSON object for the process order payload
    const orderDateTime = await DateHelper.getCurrentTimestamp();
    const modifications = PROCESS_ORDER_DATA(
      orderDateTime,
      dynamicDraftOrderInfo.documentUrl,
      dynamicDraftOrderInfo.documentBinaryUrl,
      dynamicDraftOrderInfo.uploadTimestamp
    );

    await ContestedEventApi.processOrderLegacy(caseId, modifications);

    // Return the JSON object
    return caseId;
  }

  static async judgeApproveOrders(
    caseId: string,
    dynamicDraftOrderInfo: {
      documentUrl: string;
      documentBinaryUrl: string;
      uploadTimestamp: string;
      hearingDate: string;
      courtOrderDate: string;
    }
  ): Promise<string> {
    
    const hearingDateLabel = DateHelper.formatToDayMonthYear(
      dynamicDraftOrderInfo.hearingDate
    );
  
    const modifications = APPROVE_ORDERS_DATA(
      hearingDateLabel,
      dynamicDraftOrderInfo.hearingDate,
      dynamicDraftOrderInfo.courtOrderDate,
      dynamicDraftOrderInfo.documentUrl,
      dynamicDraftOrderInfo.documentBinaryUrl,
      dynamicDraftOrderInfo.uploadTimestamp
    );

    // Update the case in CCD
    await ContestedEventApi.approveOrders(caseId, modifications);

    // Return the JSON object
    return caseId;
  }

  static async caseWorkerPerformsAddAHearing(caseId: string, date?: string, extraReplacements: any[] = []) {
    const hearingDate = date ? date : await DateHelper.getHearingDateTwelveWeeksLaterInISOFormat();
    await this.updateCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.manageHearings.ccdCallback,
        payload: PayloadPath.Contested.manageHearingAddHearing,
        replacements: ADD_A_HEARING(hearingDate, extraReplacements)
      }
    ]);
  }

  static async superCaseworkerAddDocManageCaseDocuments(caseId: string) {

    await this.updateSuperCaseWorkerSteps(caseId, [
      {
        event: ContestedEvents.manageCaseDocuments.ccdCallback,
        payload: PayloadPath.Contested.manageCaseDocumentsAddDoc
      }
    ]);
  }

  static async caseworkerPerformsAmendApplicationDetails (caseId: string, expressEnrolled: boolean) {
    const divorcePetitionIssuedDate = DateHelper.getCurrentDate();
    const payload = expressEnrolled
      ? PayloadPath.Contested.amendApplicationDetailsExpressEnrolled
      : PayloadPath.Contested.amendApplicationDetailsLeaveExpress;

    await this.updateSolicitorSteps(caseId, [
      {
        event: ContestedEvents.amendFormAApplicationDetails.ccdCallback,
        payload,
        replacements: APPLICATION_ISSUE_DATE(divorcePetitionIssuedDate)
      }
    ]);
  }
}
