import dotenv from 'dotenv';
dotenv.config();

const env = process.env.RUNNING_ENV || 'aat';

// Shared by the work allocation judges. Demo has its own password.
const waJudgePassword = env.startsWith('demo')
  ? (process.env.WA_JUDGE_PASSWORD_DEMO || process.env.WA_JUDGE_PASSWORD || '')
  : (process.env.WA_JUDGE_PASSWORD || '');

// Data which can be reused across multiple tests.
// Called simply with "import config from '../config';" and then e.g. "config.caseworker.email" in a test.
// Any new data added below will immediately be available wherever config is imported.
const configuration = {

  runningEnv: env,
  isDemo: env.startsWith('demo'),

  waEnabled: String(process.env.ENABLE_WA ?? 'true').toLowerCase() === 'true',

  // URLs
  idamUrl:
    process.env.IDAM_API_URL
    || (env.startsWith('pr-')
      ? 'https://idam-api.aat.platform.hmcts.net'
      : `https://idam-api.${env}.platform.hmcts.net`),

  manageCaseBaseURL:
    process.env.CCD_WEB_URL
    || (
      env.startsWith('pr-')
        ? `https://xui-finrem-ccd-definitions-${env}.preview.platform.hmcts.net`
        : `https://manage-case.${env}.platform.hmcts.net`
    ),

  manageOrgBaseURL:
    process.env.XUI_ORG_WEB_URL
    || (
      env.startsWith('pr-')
        ? `https://xui-mo-finrem-ccd-definitions-${env}.preview.platform.hmcts.net`
        : `https://manage-org.${env}.platform.hmcts.net`
    ),

  manageOrgAPIBaseURL:
    process.env.MANAGE_ORG_API_BASE_URL
    || (
      env.startsWith('pr-')
        ? `https://aac-finrem-ccd-definitions-${env}.preview.platform.hmcts.net`
        : `http://aac-manage-case-assignment-${env}.service.core-compute-${env}.internal`
    ),

  ccdDataStoreApi:
    process.env.CCD_DATA_API_URL
    || (
      env.startsWith('pr-')
        ? `https://ccd-data-store-api-finrem-ccd-definitions-${env}.preview.platform.hmcts.net`
        : `http://ccd-data-store-api-${env}.service.core-compute-${env}.internal`
    ),

  // Case Document Access Management. PR environments use AAT's CDAM and dm-store.
  cdamApiUrl:
    process.env.CDAM_API_URL
    || (() => {
      const cdamEnv = env.startsWith('pr-') ? 'aat' : env;
      return `http://ccd-case-document-am-api-${cdamEnv}.service.core-compute-${cdamEnv}.internal`;
    })(),

  run_accessibility:
    process.env.TESTS_FOR_ACCESSIBILITY || false,

  judge: {
    email: process.env.USERNAME_JUDGE || '',
    password: env.startsWith('demo')
      ? (process.env.PASSWORD_JUDGE_DEMO || process.env.PASSWORD_JUDGE || '')
      : (process.env.PASSWORD_JUDGE || ''),
  },

  // Work allocation judicial users (salaried, so no court booking is needed).
  // A judge only sees tasks on cases in their own region, so each test creates
  // its case at a court in the region of the judge who runs it.
  waJudges: {
    // South West (Bristol), lead judge
    amandaLove: {
      name: 'Amanda Love',
      // Typed into judge fields on orders.
      judgeTitle: 'Her Honour Judge',
      surname: 'Love',
      email: process.env.WA_JUDGE_AMANDA_LOVE_USERNAME || '',
      password: waJudgePassword,
    },
    // London, lead judge
    lopez: {
      name: 'Mr Justice Lopez',
      judgeTitle: 'The Honourable Mr Justice',
      surname: 'Lopez',
      email: process.env.WA_JUDGE_LOPEZ_USERNAME || '',
      password: waJudgePassword,
    },
    // North East (Cleveland), lead judge
    karenHoward: {
      name: 'Karen Howard',
      judgeTitle: 'District Judge',
      surname: 'Howard',
      email: process.env.WA_JUDGE_KAREN_HOWARD_USERNAME || '',
      password: waJudgePassword,
    },
    // North East (Cleveland), judge role. Known issue: she also gets lead judge
    // actions from other jurisdictions (being fixed by another team).
    bettyMatthews: {
      name: 'Betty Matthews',
      judgeTitle: 'Her Honour Judge',
      surname: 'Matthews',
      email: process.env.WA_JUDGE_BETTY_MATTHEWS_USERNAME || '',
      password: waJudgePassword,
    },
    // Demo only: South East (JRD region 5). Used as a judge from outside the
    // case's region in the global search tests.
    williamPage: {
      name: 'William Page',
      judgeTitle: 'His Honour Judge',
      surname: 'Page',
      email: process.env.WA_JUDGE_WILLIAM_PAGE_USERNAME || '',
      password: waJudgePassword,
    },
  },

  caseWorker: {
    email: process.env.USERNAME_CASEWORKER || '',
    password: process.env.PASSWORD_CASEWORKER || '',
  },

  superCaseWorker: {
    email: process.env.USERNAME_SUPERCASEWORKER || '',
    password: process.env.PASSWORD_SUPERCASEWORKER || '',
  },

  applicant_solicitor: {
    email: process.env.PLAYWRIGHT_SOLICITOR_USERNAME || '',
    password: process.env.PLAYWRIGHT_SOLICITOR_PSWD || '',
  },

  applicantCAA: {
    email: process.env.PLAYWRIGHT_APPL_CAA_USERNAME || '',
    password: process.env.PLAYWRIGHT_APPL_CAA_PSWD || '',
  },

  applicant_intervener: {
    email: process.env.PLAYWRIGHT_APPL_INTERVENER_USERNAME || '',
    password: process.env.PLAYWRIGHT_APPL_INTERVENER_PSWD || '',
  },

  applicant_barrister: {
    email: process.env.USERNAME_BARRISTER1 || '',
    password: process.env.PASSWORD_BARRISTER1 || '',
  },

  respondent_solicitor: {
    email: process.env.PLAYWRIGHT_RESPONDENT_SOL_USERNAME || 'fr_respondent_solicitor1@mailinator.com',
    password: process.env.PLAYWRIGHT_RESPONDENT_SOL_PSWD || '',
  },

  respondentCAA: {
    email: process.env.PLAYWRIGHT_RESP_CAA_USERNAME || '',
    password: process.env.PLAYWRIGHT_RESP_CAA_PSWD || '',
  },

  respondent_intervener: {
      email: process.env.PLAYWRIGHT_RESP_INTERVENER_USERNAME || '',
      password: process.env.PLAYWRIGHT_RESP_INTERVENER_PSWD || '',
  },

  respondent_barrister: {
    email: process.env.PLAYWRIGHT_RESP_BARRISTER_USERNAME || '',
    password: process.env.PLAYWRIGHT_RESP_BARRISTER_PSWD || '',
  },

  applicant_CAA2: {
    email: process.env.PLAYWRIGHT_APPL_CAA2_USERNAME || '',
    password: process.env.PLAYWRIGHT_APPL_CAA2_PSWD || '',
  },

  applicant_solicitor2: {
    email: process.env.PLAYWRIGHT_SOLICITOR2_USERNAME || '',
    password: process.env.PLAYWRIGHT_SOLICITOR2_PSWD || '',
  },

  respondentCAA2: {
    email: process.env.PLAYWRIGHT_RESP_CAA2_USERNAME || '',
    password: process.env.PLAYWRIGHT_RESP_CAA2_PSWD || '',
  },

  respondent_solicitor2: {
    email: process.env.PLAYWRIGHT_RESPONDENT_SOL2_USERNAME || '',
    password: process.env.PLAYWRIGHT_RESPONDENT_SOL2_PSWD || '',
  },

  intervener_barrister: {
    email: process.env.PLAYWRIGHT_INT_BARRISTER_USERNAME || '',
    password: process.env.PLAYWRIGHT_INT_BARRISTER_PSWD || '',
  },

  ctsc_admin: {
    email: env.startsWith('demo')
      ? (process.env.CTSC_ADMIN_USERNAME_DEMO || process.env.CTSC_ADMIN_USERNAME || '')
      : (process.env.CTSC_ADMIN_USERNAME || ''),
    password: process.env.STAFF_FR_PASSWORD || '',
  },

  ctsc_teamleader: {
    email: env.startsWith('demo')
      ? (process.env.CTSC_TEAMLEADER_USERNAME_DEMO || process.env.CTSC_TEAMLEADER_USERNAME || '')
      : (process.env.CTSC_TEAMLEADER_USERNAME || ''),
    password: process.env.STAFF_FR_PASSWORD || '',
  },

  jurisdiction: {
    familyDivorce: (process.env.CCD_WEB_URL || `https://manage-case.${env}.platform.hmcts.net`) === 'https://manage-case.demo.platform.hmcts.net'
    ? 'Family Divorce - v104-26.1'
    : 'Family Divorce'
  },

  caseType: {
    contested: 'Contested Financial Remedy',
    consented: 'Financial Remedy Consented',
  },
  eventType: {
    formA: 'Form A Application',
    paperCase: 'New Paper Case',
    consentOrder: 'Consent Order Application'
  },

  organisationNames: {
    finRem1Org: 'FinRem-1-Org',
    finRem2Org: 'FinRem-2-Org',
  },

  divorceStage: {
    decreeNisi: '1: Decree Nisi',
    decreeAbsolute: '2: Decree Absolute',
    petitionIssued: '3: Petition Issued',
  },

  loginPaths: {
    cases: 'cases',
    worklist: 'work/my-work/list',
    organisation: 'organisation',
  }

};

type ConfigurationType = typeof configuration;
export default configuration as ConfigurationType;
