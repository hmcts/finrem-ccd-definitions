import { Table } from '../../../pages/components/table';
import {envTestData} from '../../../data-utils/test_data/EnvTestDataConfig.ts';

function getFormattedDate(): string {
  return new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

export const   contestedUpdateContactDetailsTableData = {
  tableName: 'Update Contact Details',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'No'},
    'Applicant’s Details',
    { cellItem: 'Current First and Middle names', value: 'Frodo' },
    { cellItem: 'Current Last Name', value: 'Baggins' },
    'Applicant’s Contact details',
    { cellItem: 'Does the applicant live outside of the UK?', value: 'No'},
    { cellItem:'Building and Street', value: 'Water Unite, 65-68'},
    { cellItem:'Address Line 2', value: 'Leadenhall Street' },
    { cellItem: 'Town or City', value: 'London'},
    { cellItem: 'Postcode/Zipcode', value: ' EC3A 2AD' },
    { cellItem: 'Country', value: 'United Kingdom' },
    { cellItem: 'Keep the Applicant\'s contact details private from the Respondent?', value: 'Yes' },
    { cellItem: 'Is the Applicant currently a resident in a refuge?', value: 'Yes' },

    'Respondent’s Details',
    { cellItem: 'Current First and Middle names', value: 'Smeagol' },
    { cellItem: 'Current Last Name', value: 'Gollum' },
    { cellItem: 'Is the Respondent currently a resident in a refuge?', value: 'Yes' }
  ]
};

export const contestedApplicantUpdateContactDetailsTableData: Table = {
  tableName: 'Check your answers',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'Yes'},
    { cellItem: 'Select Party to which the change in representation applies:', value: 'Applicant' },
    { cellItem: 'Is the Applicant represented ?', value: 'Yes', rowType: 'label-value-adjacent'},
    'Solicitor Details',
    { cellItem: 'Solicitor’s name', value: 'Test Baggins' },
    { cellItem:'Building and Street', value: '3rd Floor, 65-68 Leadenhall St'},
    { cellItem: 'Town or City', value: 'London'},
    { cellItem: 'County', value: 'Greater London'},
    { cellItem: 'Postcode/Zipcode', value: ' EC3A 2AD' },
    { cellItem: 'Solicitor’s firm', value: 'FinRem-1-Org'},
    { cellItem: 'Your reference number', value: envTestData.ORG_ID_1 },
    'Applicant’s Details',
    { cellItem: 'Current First and Middle names', value: 'Tester case' },
    { cellItem: 'Current Last Name', value: 'Baggins' },
    { cellItem: 'Keep the Applicant\'s contact details private from the Respondent?', value: 'Yes' },
    { cellItem: 'Is the Applicant currently a resident in a refuge?', value: 'Yes' }
  ]
};

export const   contestedUpdateContactDetailsRespondentNotRepresentedTable: Table = {
  tableName: 'Update Contact Details',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'Yes'},
    { cellItem: 'Select Party to which the change in representation applies:', value: 'Respondent' },
    { cellItem: 'Is the respondent represented ?', value: 'No', rowType: 'label-value-adjacent' },
    'Respondent’s Details',
    { cellItem: 'Current First and Middle names', value: 'Smeagol' },
    { cellItem: 'Current Last Name', value: 'Gollum' },
    { cellItem: 'Building and Street', value: '10 Selsdon Road' },
    { cellItem: 'Town or City', value: 'London' },
    { cellItem: 'Country', value: 'United Kingdom' },
    { cellItem: 'Postcode/Zipcode', value: 'NW2 7NE' },
    { cellItem: 'Is the Respondent currently a resident in a refuge?', value: 'Yes' }
  ]
}; 

export const   contestedUpdateContactDetailsRespondentRepresentedAddressChangeTable: Table = {
  tableName: 'Update Contact Details',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'Yes'},
    { cellItem: 'Select Party to which the change in representation applies:', value: 'Respondent' },
    { cellItem: 'Is the respondent represented ?', value: 'Yes', rowType: 'label-value-adjacent' },
    'Respondent’s Solicitor’s Details',
    { cellItem: 'Solicitor’s name', value: 'Sauron' },
    { cellItem: 'Solicitor’s firm', value: 'Mnt Doom Sols'},
    'Respondent’s Solicitor’s Contact Details',
    { cellItem:'Building and Street', value: '10 Selsdon Road' },
    { cellItem: 'Town or City', value: 'London' },
    { cellItem: 'Postcode/Zipcode', value: 'NW2 7NE' },
    { cellItem: 'Country', value: 'United Kingdom' },
    { cellItem: 'Phone Number', value: '07821 639001' },
    { cellItem: 'Email', value: 'fr_respondent_solicitor1@mailinator.com' },
    'Respondent’s Details',
    { cellItem: 'Current First and Middle names', value: 'Smeagol' },
    { cellItem: 'Current Last Name', value: 'Gollum' },
    { cellItem: 'Is the Respondent currently a resident in a refuge?', value: 'Yes' }
  ]
}; 

export const   updateContactDetailsRespondentNotRepresentedTable = {
  tableName: 'Check your answers',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'Yes'},
    { cellItem: 'Select Party to which the change in representation applies:', value: 'Respondent' },
    { cellItem: 'Is the respondent represented ?', value: 'No' },
    'RESPONDENT DETAILS',
    { cellItem: 'Current First and Middle names', value: 'Smeagol' },
    { cellItem: 'Current Last Name', value: 'Gollum' },
    { cellItem: 'Building and Street', value: '10 Selsdon Road' },
    { cellItem: 'Town or City', value: 'London' },
    { cellItem: 'Country', value: 'United Kingdom' },
    { cellItem: 'Postcode/Zipcode', value: 'NW2 7NE' },
    { cellItem: 'Is the Respondent currently a resident in a refuge?', value: 'Yes' }
  ]
};

export const   consentedApplicantUpdateContactDetailsTableData = {
  tableName: 'Update Contact Details',
  rows: [
    { cellItem: 'Does this update include a change in representation for either party?', value: 'Yes'},
    'SOLICITOR DETAILS',
    { cellItem: 'Solicitor’s name', value: 'Test Baggins' },
    { cellItem: 'Name of your firm', value: 'FinRem-1-Org'},
    { cellItem: 'Your reference', value: envTestData.ORG_ID_1},
    { cellItem:'Building and Street', value: '3rd Floor, 65-68 Leadenhall St'},
    { cellItem: 'Town or City', value: 'London'},
    { cellItem: 'County', value: 'Greater London'},
    { cellItem: 'Postcode/Zipcode', value: ' EC3A 2AD' },
    'APPLICANT DETAILS',
    { cellItem: 'Current First and Middle names', value: 'Tester case' },
    { cellItem: 'Current Last Name', value: 'Baggins' }
  ]
};

export const postSubmissionApplicantContactDetailsData = {
  tableName: 'Update Contact Details',
  rows: [
    { cellItem: 'Solicitor’s name', value: 'John Marston' },
    { cellItem: 'Your reference', value: envTestData.ORG_ID_1 },
    { cellItem: 'Building and Street', value: '10 Selsdon Road' },
    { cellItem: 'Town or City', value: 'London' },
    { cellItem: 'Country', value: 'United Kingdom'},
    { cellItem: 'Postcode/Zipcode', value: 'NW2 7NE' },
    { cellItem: 'Phone Number', value: '01626 777514' },
    { cellItem: 'Email', value: 'fr_applicant_solicitor1@mailinator.com' }
  ]
};

export const applicationNotApprovedFixedHearingData = {
  tableName: 'Application Not Approved',
  rows: [
    { cellItem: 'AND AFTER', value: 'Example text' },
    { cellItem: 'Reason for Refusal', value: '\t\n' +
          'Application should be fixed for hearing on first available date for 20 minutes when the court will consider whether the draft order should be approved. Both parties should attend and if they do not do so the Court may not approve the order' },
    { cellItem: 'Select Judge', value: 'District Judge'},
    { cellItem: 'Name of Judge', value: envTestData.JUDGE_SURNAME },
    { cellItem: 'Date of order', value: getFormattedDate()}
  ]
};
