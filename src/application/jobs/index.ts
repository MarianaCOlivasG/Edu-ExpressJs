import { registerDailyLogJob } from './daily-log.job';
import { registerEmailJob } from './dummy-email.job';


export const registerJobs = async () => {
  await registerDailyLogJob();
  await registerEmailJob();
};
