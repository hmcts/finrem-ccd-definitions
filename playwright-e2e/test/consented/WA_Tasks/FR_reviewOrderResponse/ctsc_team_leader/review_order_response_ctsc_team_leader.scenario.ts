import config from '../../../../../config/config.ts';
import type { ReviewOrderResponseManageTaskUser } from '../review_order_response.common.ts';

export const ctscTeamLeader: ReviewOrderResponseManageTaskUser = {
  name: 'CTSC Team Leader',
  email: config.ctsc_teamleader.email,
  password: config.ctsc_teamleader.password,
  historyAuthor: 'Ctsc TEAMLEADER',
  checksAllWork: true,
  completesTask: false,
  role: 'teamLeader',
  searchName: 'Ctsc Teamleader',
  assignedToName: 'Ctsc Teamleader',
  manageActions: ['Reassign task'],
  assignTask: {
    assignee: {
      searchName: 'CTSC Admin',
      email: config.ctsc_admin.email,
      assignedToName: 'Ctsc Admin'
    }
  }
};
