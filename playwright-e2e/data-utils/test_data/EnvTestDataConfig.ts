const env = process.env.RUNNING_ENV || 'aat';

const configs = {
  aat: {
    DOCUMENT_URL: 'http://dm-store-aat.service.core-compute-aat.internal/documents/fb21c3c0-4a60-42c7-9aaf-d07f42141c29',
    DOCUMENT_BINARY_URL: 'http://dm-store-aat.service.core-compute-aat.internal/documents/fb21c3c0-4a60-42c7-9aaf-d07f42141c29/binary',
    ORG_ID_1: 'Y707HZM',
    ORG_ID_2: '95V5X7X',
    PBA_NUMBER: 'PBA0089162',
    PBA_ACCOUNT_NAME: 'Bag End',
    JUDGE_NAME: 'Mario Lopez',
    JUDGE_SURNAME: 'Lopez',
    APP_SOL_STREET_NUMBER: '3rd Floor, 65-68 Leadenhall St',
    APP_SOL_BUILDING_STREET: '3rd Floor, 65-68 Leadenhall St',
    APP_SOL_TOWN_CITY: 'London',
    APP_SOL_COUNTY: 'Greater London',
    APP_SOL_POSTCODE: 'EC3A 2AD', 
    APP_SOL_NAME: 'APP APP',
    RESP_SOL_STREET_NUMBER: '3rd Floor, 65-68 Leadenhall St',
    RESP_SOL_BUILDING_STREET: '3rd Floor, 65-68 Leadenhall St',
    RESP_SOL_TOWN_CITY: 'London',
    RESP_SOL_COUNTY: 'Greater London',
    RESP_SOL_POSTCODE: 'EC3A 2AD',
    RESP_SOL_NAME: 'Smeagol Gollum',
    CTSC_ADMIN_NAME: 'Ctsc Admin',
    CTSC_TEAM_LEADER_NAME: 'Ctsc Teamleader'
  },
  demo: {
    DOCUMENT_URL: 'http://dm-store-demo.service.core-compute-demo.internal/documents/d441d7ff-a187-418a-8d47-31198c3e5042',
    DOCUMENT_BINARY_URL: 'http://dm-store-demo.service.core-compute-demo.internal/documents/d441d7ff-a187-418a-8d47-31198c3e5042/binary',
    ORG_ID_1: 'KUOPA4B',
    ORG_ID_2: 'N7GN4FP',
    PBA_NUMBER: 'PBA0090111',
    PBA_ACCOUNT_NAME: 'applicantSolicitorFirm',
    JUDGE_NAME: 'Mario Lopez',
    JUDGE_SURNAME: 'Lopez',
    APP_SOL_STREET_NUMBER: '131',
    APP_SOL_BUILDING_STREET: '131 Regency Square',
    APP_SOL_TOWN_CITY: 'Warrington',
    APP_SOL_COUNTY: 'Cheshire',
    APP_SOL_POSTCODE: 'WA5 0EX',
    APP_SOL_NAME: 'Senior Dude',
    RESP_SOL_STREET_NUMBER: '134',
    RESP_SOL_BUILDING_STREET: '134 Regency Square',
    RESP_SOL_TOWN_CITY: 'Warrington',
    RESP_SOL_COUNTY: 'Cheshire',
    RESP_SOL_POSTCODE: 'WA1 4PF',
    RESP_SOL_NAME: 'Sauron',
    CTSC_ADMIN_NAME: 'CTSC Admin',
    CTSC_TEAM_LEADER_NAME: 'CTSC TL'
  }
};
// get the environment variable RUNNING_ENV, default to 'aat' if not set
export const envTestData =
  configs.hasOwnProperty(env)
    ? configs[env as keyof typeof configs]
    : configs.aat;
