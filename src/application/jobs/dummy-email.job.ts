import { envs } from '../../config/envs';
import { emailJobQueue } from '../../infrastructure/jobs/job-queue';

export const registerEmailJob = async () => {

  const cronExpression = `${envs.EMAIL_JOB_MINUTE} ${envs.EMAIL_JOB_HOUR} * * *`;

  await emailJobQueue.add(
    'send-email',
    {
      to: 'marianaolivas031096@gmail.com'
    },
    {
      repeat: {
        pattern: cronExpression,
        tz: envs.TIMEZONE,
      },
      removeOnComplete: true,
      removeOnFail: true,
    }
  );

  console.log(
    `[JOB] Dummy email scheduled at ${envs.EMAIL_JOB_HOUR}:${envs.EMAIL_JOB_MINUTE}`
  );
};
