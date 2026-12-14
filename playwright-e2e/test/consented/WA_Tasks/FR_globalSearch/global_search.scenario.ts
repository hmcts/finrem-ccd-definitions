import config from '../../../../config/config.ts';
import { ConsentedCaseFactory } from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import type { GlobalSearchCriteria, GlobalSearchResult } from '../../../../pages/GlobalSearchPage.ts';

export const DEMO_ONLY_REASON = 'Global search (DFR-5100) can only be tested on Demo: run with RUNNING_ENV=demo';

// Every API-created consented case has the same party names, so a search on
// them returns many pages of results. Each run gives its case its own names
// and references, so a search finds only that case.
const randomLetters = (length: number): string => {
  return Array.from({ length }, () => {
    return String.fromCharCode(97 + Math.floor(Math.random() * 26));
  }).join('');
};

const randomDigits = (length: number): string => {
  return Array.from({ length }, () => {
    return Math.floor(Math.random() * 10);
  }).join('');
};

export type GlobalSearchCase = {
  caseId: string;
  applicantSurname: string;
  respondentSurname: string;
  respondentSolicitorName: string;
  respondentSolicitorFirm: string;
  divorceCaseNumber: string;
};

// Fixed values from the base consented payload, which the case keeps.
const APPLICANT_FIRST_NAME = 'Frodo';
const RESPONDENT_FIRST_NAME = 'Smeagol';
const RESPONDENT_SOLICITOR_EMAIL = 'fr_respondent_solicitor1@mailinator.com';
const RESPONDENT_SOLICITOR_ADDRESS_LINE_1 = 'Water Unite, 65-68';
const RESPONDENT_SOLICITOR_POSTCODE = 'EC3A 2AD';

// The base payload puts the case at East London Family Court (London region).
const CASE_LOCATION = 'East London Family Court';

// Creates and submits a consented case with unique party names and divorce
// case number.
export const createGlobalSearchCase = async (): Promise<GlobalSearchCase> => {
  const tag = randomLetters(8);
  const parties = {
    applicantSurname: `Baggins${tag}`,
    respondentSurname: `Gollum${tag}`,
    respondentSolicitorName: `Sauron${tag}`,
    respondentSolicitorFirm: `Firm${tag}`,
    divorceCaseNumber: `ZZ${randomDigits(2)}D${randomDigits(5)}`
  };
  const caseId = await ConsentedCaseFactory.createConsentedCaseUpToApplicationPaymentSubmission([
    { action: 'insert', key: 'applicantLName', value: parties.applicantSurname },
    { action: 'insert', key: 'appRespondentLName', value: parties.respondentSurname },
    { action: 'insert', key: 'rSolicitorName', value: parties.respondentSolicitorName },
    { action: 'insert', key: 'rSolicitorFirm', value: parties.respondentSolicitorFirm },
    { action: 'insert', key: 'divorceCaseNumber', value: parties.divorceCaseNumber }
  ]);
  // The CCD API returns the id as a number, whatever the declared type.
  return { caseId: String(caseId), ...parties };
};

export const expectedResult = (searchCase: GlobalSearchCase): GlobalSearchResult => {
  return {
    caseName: `${searchCase.applicantSurname} vs ${searchCase.respondentSurname}`,
    service: config.jurisdiction.familyDivorce,
    // The base payload pays by Help With Fees.
    state: 'Awaiting HWF Decision',
    location: CASE_LOCATION
  };
};

export type SearchScenario = {
  title: string;
  criteria: (searchCase: GlobalSearchCase) => GlobalSearchCriteria;
};

// One search for each field in the consented SearchCriteria and SearchParty
// definitions (the applicant solicitor is also indexed, but its details are
// the same on every test case, so it is not searched). Date of birth and date of death are not mapped for consented
// cases. The solicitor email, address and postcode are shared by every test
// case, so they are searched together with the solicitor's unique name.
export const searchScenarios: SearchScenario[] = [
  {
    title: '16-digit case reference',
    criteria: (c) => { return { caseReference: c.caseId }; }
  },
  {
    title: 'other reference (divorce case number)',
    criteria: (c) => { return { otherReference: c.divorceCaseNumber }; }
  },
  // Names are stored as "first names surname", and a surname on its own does
  // not match: the full name, or a wildcard for the unknown part, is needed.
  {
    title: 'applicant full name',
    criteria: (c) => { return { name: `${APPLICANT_FIRST_NAME} ${c.applicantSurname}` }; }
  },
  {
    title: 'applicant name with a wildcard first name',
    criteria: (c) => { return { name: `${APPLICANT_FIRST_NAME[0]}* ${c.applicantSurname}` }; }
  },
  {
    title: 'respondent full name, with the Divorce service selected',
    criteria: (c) => { return { name: `${RESPONDENT_FIRST_NAME} ${c.respondentSurname}`, service: 'Divorce' }; }
  },
  {
    title: 'respondent solicitor firm',
    criteria: (c) => { return { name: c.respondentSolicitorFirm }; }
  },
  {
    title: 'respondent solicitor name and email address',
    criteria: (c) => { return { name: c.respondentSolicitorName, email: RESPONDENT_SOLICITOR_EMAIL }; }
  },
  {
    title: 'respondent solicitor name, first line of address and postcode',
    criteria: (c) => {
      return {
        name: c.respondentSolicitorName,
        addressLine1: RESPONDENT_SOLICITOR_ADDRESS_LINE_1,
        postcode: RESPONDENT_SOLICITOR_POSTCODE
      };
    }
  }
];

// A name no case has.
export const noMatchCriteria = (): GlobalSearchCriteria => {
  return { name: `Nomatch${randomLetters(10)}`, service: 'Divorce' };
};

export const applicantFullName = (searchCase: GlobalSearchCase): string => {
  return `${APPLICANT_FIRST_NAME} ${searchCase.applicantSurname}`;
};

export const users = {
  ctscAdmin: { name: 'CTSC admin', ...config.ctsc_admin },
  // London (JRD region 1), the same region as the case.
  inRegionJudge: config.waJudges.lopez,
  // South East (JRD region 5).
  outOfRegionJudge: config.waJudges.williamPage,
  solicitor: config.applicant_solicitor
};
