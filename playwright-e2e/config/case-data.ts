// Enums for Case Types and User Types
export enum CaseType {
  Consented = "FinancialRemedyMVP2",
  Contested = "FinancialRemedyContested"
}

export enum UserType {
  Solicitor = "solicitor",
  Caseworker = "caseworker"
}

// Interface for Case Events
export interface CaseEvent {
  listItem: string;
  ccdCallback: string;
}

// Common Events (shared between Consented and Contested cases)
export const CommonEvents: Record<string, CaseEvent> = {
  applicationPaymentSubmission: {
    listItem: "Case Submission",
    ccdCallback: "FR_applicationPaymentSubmission"
  },
  hwfDecisionMade: {
    listItem: "HWF Application Accepted",
    ccdCallback: "FR_HWFDecisionMade"
  },
  issueApplication: {
    listItem: "Issue Application",
    ccdCallback: "FR_issueApplication"
  },
  createFlag: {
    listItem: "Create Flag",
    ccdCallback: "createFlags"
  },
  manageFlags: {
    listItem: "Manage Flags",
    ccdCallback: "manageFlags"
  },
  addNotes: {
    listItem: "Add Note",
    ccdCallback: "FR_caseNotes"
  },
  closeCase: {
    listItem: "Close Case",
    ccdCallback: "FR_close"
  },
  createGeneralEmail: {
    listItem: "Create General Email",
    ccdCallback: "FR_generalEmail"
  },
  stopRepresentingClient: {
    listItem: "Stop representing a client",
    ccdCallback: "FR_stopRepresentingClient"
  },
  updateContactDetails: {
    listItem: "Update contact details",
    ccdCallback: "FR_updateContactDetails"
  },
  updateContactDetailsSolicitor: {
    listItem: "Update Contact Details",
    ccdCallback: "FR_updateCaseDetailsSolicitor"
  },
  attachScannedDocs: {
    listItem: "Attach scanned docs",
    ccdCallback: "attachScannedDocs"
  }
};

// Consented Events
export const ConsentedEvents: Record<string, CaseEvent> = {
  createCase: {
    listItem: "Consent Order Application",
    ccdCallback: "FR_solicitorCreate"
  },
  approveApplication: {
    listItem: "Approve Application",
    ccdCallback: "FR_approveApplication"
  },
  sendOrder: {
    listItem: "Send Order",
    ccdCallback: "FR_sendOrderForApproved"
  },
  assignToJudgeConsentMade: {
    listItem: "Assign To Judge",
    ccdCallback: "FR_referToJudgeFromClose"
  },
  uploadApprovedOrder: {
    listItem: "Upload Approved Order",
    ccdCallback: "FR_uploadApprovedOrder"
  },
  orderRefusal: {
    listItem: "Application Not Approved",
    ccdCallback: "FR_orderRefusal"
  },
  sendRefusedOrder: {
    listItem: "Send Order",
    ccdCallback: "FR_sendOrder"
  },
  respondToOrder: {
    listItem: "Respond To Order",
    ccdCallback: "FR_respondToOrder"
  },
  assignToJudgeFromRespondToOrder: {
    listItem: "Assign To Judge",
    ccdCallback: "FR_referToJudgeFromRespondToOrder"
  },
  updateFrCourtInfo: {
    listItem: "Update FR Court Info",
    ccdCallback: "FR_updateCourtInfo"
  },
  hwfFeeAccountDebited: {
    listItem: "Fee Account Debited",
    ccdCallback: "FR_paymentMadeFromHWF"
  },
  awaitingInformation: {
    listItem: "Awaiting Information",
    ccdCallback: "FR_awaitingInfo"
  },
  issueApplicationFromInfoReceived: {
    listItem: "Issue Application",
    ccdCallback: "FR_issueApplicationFromInfoReceived"
  },
  solicitorUploadDocument: {
    listItem: "Solicitor Upload document",
    ccdCallback: "FR_solUploadDocumentv2"
  },
  createGeneralLetter: {
    listItem: "Create General Letter",
    ccdCallback: "FR_generalLetter"
  },
  generalOrderFromInfoReceived: {
    listItem: "General Order",
    ccdCallback: "FR_generalOrderFromInfoReceived"
  },
  listForHearing: {
    listItem: "List for hearing",
    ccdCallback: "FR_listForHearing"
  },
  awaitingPaymentResponseFromHWF: {
    listItem: "Awaiting Payment Response",
    ccdCallback: "FR_awaitingPaymentResponseFromHWF"
  },
  amendFinalOrder: {
    listItem: "Amend Final Order",
    ccdCallback: "FR_amendFinalOrder"
  },
  // Common events
  createFlag: CommonEvents.createFlag,
  manageFlags: CommonEvents.manageFlags,
  applicationPaymentSubmission: CommonEvents.applicationPaymentSubmission,
  hwfDecisionMade: CommonEvents.hwfDecisionMade,
  issueApplication: CommonEvents.issueApplication,
  addNotes: CommonEvents.addNotes,
  stopRepresentingClient: CommonEvents.stopRepresentingClient
};

// Contested Events
export const ContestedEvents: Record<string, CaseEvent> = {
  createCase: {
    listItem: "Form A Application",
    ccdCallback: "FR_solicitorCreate"
  },
  createPaperCase: {
    listItem: "Paper Case",
    ccdCallback: "FR_newPaperCase"
  },
  progressToListing: {
    listItem: "Progress to Listing",
    ccdCallback: "FR_progressToSchedulingAndListing"
  },
  amendFormAApplicationDetails: {
    listItem: "Amend Application Details",
    ccdCallback: "FR_amendApplication"
  },
  manageExpressCase: {
    listItem: "Manage Express Case",
    ccdCallback: "FR_manageExpressCase_v2"
  },
  giveAllocationDirection: {
    listItem: "Give Allocation Directions",
    ccdCallback: "FR_giveAllocationDirectionsV2"
  },
  amendPaperApplicationDetails: {
    listItem: "Amend Application Details",
    ccdCallback: "FR_amendPaperApplication"
  },
  manualPayment: {
    listItem: "Manual Payment",
    ccdCallback: "FR_manualPayment"
  },
  allocateToJudge: {
    listItem: "Allocate to Judge",
    ccdCallback: "FR_allocateToJudge"
  },
  uploadDraftOrders: {
      listItem: "Upload draft orders",
      ccdCallback: "FR_draftOrders"
  },
  generalApplicationDirections: {
    listItem: "General Application Directions",
    ccdCallback: "FR_GeneralApplicationDirectionsMH"
  },
  createGeneralApplication: {
    listItem: "Create General Application",
    ccdCallback: "createGeneralApplication"
  },
  generalApplicationReferToJudge: {
    listItem: "Refer to Judge (Application)",
    ccdCallback: "FR_generalApplicationReferToJudge"
  },
  generalApplicationOutcome: {
    listItem: "General Application Outcome",
    ccdCallback: "FR_GeneralApplicationOutcome"
  },
  approveOrders: {
    listItem: "Approve orders",
    ccdCallback: "FR_approveOrders"
  },
  processOrder: {
    listItem: "Process Order",
    ccdCallback: "FR_processOrder"
  },
  manageHearings: {
    listItem: "Manage Hearings",
    ccdCallback: "FR_manageHearings"
  },
  manageCaseDocuments: {
    listItem: "Manage case documents",
    ccdCallback: "FR_newManageCaseDocuments"
  },
  refund: {
    listItem: "Refund",
    ccdCallback: "FR_refund"
  },
  manageBarrister: {
    listItem: "Manage Barrister",
    ccdCallback: "FR_manageBarrister"
  },
  prepareForHearing: {
    listItem: "Prepare For Hearing",
    ccdCallback: "FR_prepareForHearing"
  },
  createGeneralOrder: {
    listItem: "Create General Order",
    ccdCallback: "FR_generalOrder"
  },
  contestedSendOrder: {
    listItem: "Send Order",
    ccdCallback: "FR_sendOrder"
  },
  manageInterveners: {
    listItem: "Manage Interveners",
    ccdCallback: "manageInterveners"
  },
  submitUploadedCaseFiles: {
    listItem: "Submit Uploaded Case Files",
    ccdCallback: "FR_submitUploadedCaseFiles"
  },
  consentOrder: {
    listItem: "Final Consent Order",
    ccdCallback: "FR_consentOrder"
  },
  createGeneralOrderConsent: {
    listItem: "Create General Order (consent)",
    ccdCallback: "FR_generalOrderConsent"
  },
  respondToConsentOrder: {
    listItem: "Respond to Consent Order",
    ccdCallback: "FR_respondToConsentOrder"
  },
  assignToJudgeConsent: {
    listItem: "Assign to Judge (consent)",
    ccdCallback: "FR_assignToJudgeConsent"
  },
  consentApplicationApproved: {
    listItem: "Consent Application Approved",
    ccdCallback: "FR_consentOrderApproved"
  },
  consentOrderNotApproved: {
    listItem: "Consent Order Not Approved",
    ccdCallback: "FR_consentOrderNotApproved"
  },
  sendConsentOrder: {
    listItem: "Send Order (consent)",
    ccdCallback: "FR_consentSendOrder"
  },
  uploadApprovedOrder: {
    listItem: "Upload approved order",
    ccdCallback: "FR_uploadApprovedOrderMh"
  },
  judgeUploadApprovedOrder: {
    listItem: "Upload approved order",
    ccdCallback: "FR_judgeDraftDirectionOrder"
  },
  removeCaseDocument: {
    listItem: "Remove Case Document",
    ccdCallback: "FR_removeCaseDocument"
  },
  generalOrderConsent: {
    listItem: "Create General Order (consent)",
    ccdCallback: "FR_generalOrderConsent"
  },
  
  // Common events
  createFlag: CommonEvents.createFlag,
  manageFlags: CommonEvents.manageFlags,
  applicationPaymentSubmission: CommonEvents.applicationPaymentSubmission,
  hwfDecisionMade: CommonEvents.hwfDecisionMade,
  issueApplication: CommonEvents.issueApplication,
  addNotes: CommonEvents.addNotes,
  closeCase: CommonEvents.closeCase
};

export const PayloadPath = {
  Consented: {
    // base case data
    base: "./playwright-e2e/resources/case_data/consented/ccd-consented-case-creation.json",

    // Payload Submissions
    applicationPaymentSubmission: "./playwright-e2e/resources/payload/consented/solicitor/case-submission.json",
    issueApplication: "./playwright-e2e/resources/payload/consented/caseworker/issue-application.json",
    createFlag: "./playwright-e2e/resources/payload/consented/caseworker/create-flag.json",
    orderRefusal: "./playwright-e2e/resources/payload/consented/judiciary/order-refusal.json",
    solicitorUploadDocument: "./playwright-e2e/resources/payload/consented/solicitor/solicitor-upload-document.json",
    respondToOrder: "./playwright-e2e/resources/payload/consented/solicitor/respond-to-order.json",
    assignToJudgeFromRespondToOrder: "./playwright-e2e/resources/payload/consented/caseworker/assign-to-judge-from-respond-to-order.json",
    uploadApprovedOrder: "./playwright-e2e/resources/payload/consented/caseworker/upload-approved-order.json"
  },
  Contested: {
    // Base case data
    formA: "./playwright-e2e/resources/case_data/contested/forma/ccd-contested-base.json",
    paper: "./playwright-e2e/resources/case_data/contested/paper_case/ccd-contested-base.json",
    refugePaperCase: "./playwright-e2e/resources/case_data/contested/paper_case/ccd-contested-refuge-applicant.json",

    // Payload submissions
    formASubmit: "./playwright-e2e/resources/payload/contested/solicitor/case-submission.json",
    schedule1: "./playwright-e2e/resources/payload/contested/solicitor/schedule1-create-case.json",
    hwfPayment: "./playwright-e2e/resources/payload/contested/caseworker/HWF-payment.json",
    hwfDecisionMade: "./playwright-e2e/resources/payload/contested/caseworker/HWF-application-accepted.json",
    manualPayment: "./playwright-e2e/resources/payload/contested/caseworker/manual-payment.json",
    issueApplication: "./playwright-e2e/resources/payload/contested/caseworker/issue-application.json",
    progressToListing: "./playwright-e2e/resources/payload/contested/caseworker/progress-to-listing.json",
    generalApplicationCreate: "./playwright-e2e/resources/payload/contested/caseworker/create-general-application/sender-is-applicant.json",
    referToJudgeEmailIsNull: "./playwright-e2e/resources/payload/contested/caseworker/refer-to-judge/judge-email-is-null.json",
    generalApplicationOutcomeOther: "./playwright-e2e/resources/payload/contested/caseworker/general-application-outcome/outcome-is-other.json",
    generalApplicationOldHearingRequiredYes: "./playwright-e2e/resources/payload/contested/caseworker/general-application-directions/old-style-hearing-required-yes.json",
    judiciaryBasicApproveOrders: "./playwright-e2e/resources/payload/contested/judiciary/most-basic-approve-orders.json",
    processOrderBasicTwoHearing: "./playwright-e2e/resources/payload/contested/caseworker/process-order/basic-two-hearing.json",
    createFlag: "./playwright-e2e/resources/payload/consented/caseworker/create-flag.json",
    manageIntervenersAddApplicantInt: "./playwright-e2e/resources/payload/contested/caseworker/manage-interveners/add-applicant-intervener.json",
    manageIntervenersAddRespondentInt: "./playwright-e2e/resources/payload/contested/caseworker/manage-interveners/add-respondent-intervener.json",
    manageBarristerAddApplicantBarrister: "./playwright-e2e/resources/payload/contested/caseworker/manage-barristers/add-applicant-barrister.json",
    manageBarristerAddRespondentBarrister: "./playwright-e2e/resources/payload/contested/caseworker/manage-barristers/add-respondent-barrister.json",
    consentOrderApplication: "./playwright-e2e/resources/payload/contested/caseworker/consent-order/consent-order-application.json",
    manageBarristerAddIntervenerBarrister: "./playwright-e2e/resources/payload/contested/caseworker/manage-barristers/add-intervener-barrister.json",
    agreedDraftOrderApplicant: "./playwright-e2e/resources/payload/contested/caseworker/upload-draft-orders/agreed-draft-orders-applicant.json",
    manageHearingAddHearing: "./playwright-e2e/resources/payload/contested/caseworker/manage-hearing/add-a-hearing/add-a-hearing.json",
    manageCaseDocumentsAddDoc: "./playwright-e2e/resources/payload/contested/supercaseworker/manage-case-documents-add.json",
    amendApplicationDetailsExpressEnrolled: "./playwright-e2e/resources/payload/contested/solicitor/amend-application-details/amend-application-details-express-enrolled.json",
    amendApplicationDetailsLeaveExpress: "./playwright-e2e/resources/payload/contested/solicitor/amend-application-details/amend-application-details-leave-express.json",
    generalOrderConsent: "./playwright-e2e/resources/payload/contested/caseworker/general-order-consent/general-order-consent.json",
    respondToConsentOrder: "./playwright-e2e/resources/payload/contested/caseworker/respond-to-consent-order/respond-to-consent-order.json"
  }
} as const;
