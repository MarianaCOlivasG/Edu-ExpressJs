
import { dailyJobQueue } from '../../infrastructure/jobs/job-queue';
import { envs } from '../../config/envs';


// ┌──────── minuto
// │ ┌────── hora
// │ │ ┌──── día del mes
// │ │ │ ┌── mes
// │ │ │ │ ┌─ día de la semana (0-7, domingo = 0 o 7)
// │ │ │ │ │
// * * * * *

// No mezcles día del mes y día de la semana al mismo tiempo. Cron ejecuta si UNO de los dos coincide (no ambos).



export const registerDailyLogJob = async () => {

    const cronExpression = `${envs.DAILY_JOB_MINUTE} ${envs.DAILY_JOB_HOUR} ${envs.DAILY_JOB_DAY_OF_MONTH} ${envs.DAILY_JOB_MONTH} ${envs.DAILY_JOB_DAY_OF_WEEK}`;

    await dailyJobQueue.add(
      'daily-log',
      {},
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
      `[JOB] Daily log scheduled at ${envs.DAILY_JOB_HOUR}:${envs.DAILY_JOB_MINUTE}`
    );
};
