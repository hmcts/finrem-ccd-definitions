export const taskManagementActions = [
  'Assign task',
  'Reassign task',
  'Cancel task',
  'Assign to me',
  'Mark as done',
  'Unassign task'
] as const;

export type TaskManagementAction = typeof taskManagementActions[number];

export type TaskUserRole = 'admin' | 'teamLeader' | 'judge' | 'leadJudge';

export interface TaskDetails {
  readonly name: string;
  readonly priority: string;
  readonly dueDate: string;
  readonly assignedTo: string;
}

export const unassignedTaskActions: Readonly<Record<
    TaskUserRole,
    readonly TaskManagementAction[]
>> = {
  admin: ['Assign to me'],
  teamLeader: ['Assign task', 'Cancel task', 'Assign to me'],
  // Judicial users: Mark as done is only offered once the task is assigned.
  judge: ['Assign to me'],
  leadJudge: ['Assign task', 'Cancel task', 'Assign to me']
};

export const assignedTaskActions: Readonly<Record<
    TaskUserRole,
    readonly TaskManagementAction[]
>> = {
  admin: ['Cancel task', 'Mark as done'],
  teamLeader: [
    'Cancel task',
    'Mark as done',
    'Reassign task',
    'Unassign task'
  ],
  judge: ['Cancel task', 'Mark as done', 'Unassign task'],
  leadJudge: [
    'Cancel task',
    'Mark as done',
    'Reassign task',
    'Unassign task'
  ]
};

export const TaskName = {
  CheckHelpWithFees: 'Check Help With Fees',
  CheckAndIssueApplication: 'Check and Issue Application'
} as const;

export type TaskName = typeof TaskName[keyof typeof TaskName];

export const TaskCompletionEventName = {
  HWFApplicationAccepted: 'HWF Application Accepted',
  FeeAccountDebited: 'Fee Account Debited',
  AwaitingPaymentResponse: 'Awaiting Payment Response'
  HWFAcceptedAndIssue: 'HWF Accepted & Issue',
  FeeAccountDebitedAndIssue: 'Fee Account Debited & Issue',
  FeeAccountDebited: 'Fee Account Debited'

} as const;

export type TaskCompletionEventName = typeof TaskCompletionEventName[keyof typeof TaskCompletionEventName];
