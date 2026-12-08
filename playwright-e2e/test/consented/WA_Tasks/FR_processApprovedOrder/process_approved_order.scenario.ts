import config from '../../../../config/config.ts';
import {
  assignedTaskActions,
  unassignedTaskActions
} from '../../../../pages/WAtasks/TaskTypes.ts';
import {
  defineTaskScenario,
  type TaskUserScenario
} from '../../../../pages/WAtasks/TaskScenario.ts';
import type { ReplacementAction } from '../../../../types/replacement-action.ts';
import { ConsentedCaseFactory } from '../../../../data-utils/factory/consented/ConsentedCaseFactory.ts';
import { envTestData } from '../../../../data-utils/test_data/EnvTestDataConfig.ts';

export const AMEND_FINAL_ORDER = 'Amend Final Order';

export const pensionDocumentReplacements: ReplacementAction[] = [
  { action: 'insert', key: 'natureOfApplication2[1]', value: 'Pension Sharing Order' },
  { action: 'insert', key: 'pensionCollection[0].value.typeOfDocument', value: 'Form P1' },
  { action: 'insert', key: 'pensionCollection[0].value.uploadedDocument.document_url', value: envTestData.DOCUMENT_URL },
  { action: 'insert', key: 'pensionCollection[0].value.uploadedDocument.document_binary_url', value: envTestData.DOCUMENT_BINARY_URL },
  { action: 'insert', key: 'pensionCollection[0].value.uploadedDocument.document_filename', value: 'form-p1.pdf' }
];


export const processApprovedOrder = defineTaskScenario({
  taskName: 'Process Approved Order',
  taskType: 'processApprovedOrder',
  dueInWorkingDays: 5,
  roles: {
    admin: {
      unassignedActions: unassignedTaskActions.admin,
      assignedActions: assignedTaskActions.admin
    },
    teamLeader: {
      unassignedActions: unassignedTaskActions.teamLeader,
      assignedActions: assignedTaskActions.teamLeader
    }
  }
} as const);

export interface ProcessApprovedOrderScenario extends TaskUserScenario {
  readonly replacements?: readonly ReplacementAction[];
}

export const processApprovedOrderUserScenarios = [
  {
    user: {
      role: 'admin',
      name: 'CTSC Admin',
      email: config.ctsc_admin.email,
      password: config.ctsc_admin.password
    },
    completionAction: 'Mark as done',
    replacements: pensionDocumentReplacements
  },
  {
    user: {
      role: 'teamLeader',
      name: 'CTSC Team Leader',
      email: config.ctsc_teamleader.email,
      password: config.ctsc_teamleader.password
    },
    completionAction: AMEND_FINAL_ORDER,
    replacements: pensionDocumentReplacements
  },
  {
    user: {
      role: 'admin',
      name: 'CTSC Admin',
      email: config.ctsc_admin.email,
      password: config.ctsc_admin.password
    },
    completionAction: 'Cancel task',
    replacements: pensionDocumentReplacements
  }
] as const satisfies readonly ProcessApprovedOrderScenario[];

export type Scenario = typeof processApprovedOrderUserScenarios[number];

export const createProcessApprovedOrderCase = (
  extraReplacements: readonly ReplacementAction[] = []
): Promise<string> => {
  return ConsentedCaseFactory.createConsentedCaseUpToApplicationPaymentSubmission(
    [...pensionDocumentReplacements, ...extraReplacements],
    { uniqueDocuments: true }
  );
};
