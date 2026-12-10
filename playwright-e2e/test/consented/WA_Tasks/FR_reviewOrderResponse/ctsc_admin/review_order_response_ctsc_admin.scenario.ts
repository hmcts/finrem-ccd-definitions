import config from '../../../../../config/config.ts';
import type { ReviewOrderResponseManageTaskUser } from '../review_order_response.common.ts';

export const ctscAdmin: ReviewOrderResponseManageTaskUser = {
  name: 'CTSC Admin',
  email: config.ctsc_admin.email,
  password: config.ctsc_admin.password,
  historyAuthor: 'Ctsc ADMIN',
  checksAllWork: false,
  completesTask: true,
  role: 'admin',
  searchName: 'CTSC Admin',
  assignedToName: 'Ctsc Admin',
  manageActions: ['Cancel task', 'Mark as done']
};
