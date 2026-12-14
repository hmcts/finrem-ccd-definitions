import config from '../../../../../config/config.ts';
import { envTestData } from '../../../../../data-utils/test_data/EnvTestDataConfig.ts';
import type { CheckResponseReceivedUser } from '../check_response_received.common.ts';

export const ctscAdmin: CheckResponseReceivedUser = {
  name: 'CTSC Admin',
  email: config.ctsc_admin.email,
  password: config.ctsc_admin.password,
  displayName: envTestData.CTSC_ADMIN_NAME,
  role: 'admin'
};
