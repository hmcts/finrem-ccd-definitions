import config from '../../../../../config/config.ts';
import { envTestData } from '../../../../../data-utils/test_data/EnvTestDataConfig.ts';
import type { CheckResponseReceivedUser } from '../check_response_received.common.ts';

export const ctscTeamLeader: CheckResponseReceivedUser = {
  name: 'CTSC Team Leader',
  email: config.ctsc_teamleader.email,
  password: config.ctsc_teamleader.password,
  displayName: envTestData.CTSC_TEAM_LEADER_NAME,
  role: 'teamLeader'
};
