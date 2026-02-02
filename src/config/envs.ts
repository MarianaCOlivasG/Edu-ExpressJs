

import 'dotenv/config';
import { get } from 'env-var';

export const envs = {

  HOST: get('HOST').required().asString(),
  PORT: get('PORT').required().asPortNumber(),

  DB_HOST: get('DB_HOST').required().asString(),
  DB_PORT: get('DB_PORT').required().asPortNumber(),
  DB_PASSWORD: get('DB_PASSWORD').asString(),
  DB_USERNAME: get('DB_USERNAME').required().asString(),
  DB_NAME: get('DB_NAME').required().asString(),

  JWT_SEED: get('JWT_SEED').required().asString(),

  REDIS_HOST: get('REDIS_HOST').required().asString(),
  REDIS_PORT: get('REDIS_PORT').required().asPortNumber(),
  REDIS_USER: get('REDIS_USER').required().asString(),
  REDIS_PASSWORD: get('REDIS_PASSWORD').required().asString(),


  DAILY_JOB_HOUR: get('DAILY_JOB_HOUR').required().asInt(),
  DAILY_JOB_MINUTE: get('DAILY_JOB_MINUTE').default(0).asInt(),
  DAILY_JOB_DAY_OF_MONTH: get('DAILY_JOB_DAY_OF_MONTH').default('*').asString(),
  DAILY_JOB_MONTH: get('DAILY_JOB_MONTH').default('*').asString(),
  DAILY_JOB_DAY_OF_WEEK: get('DAILY_JOB_DAY_OF_WEEK').default('*').asString(),

  EMAIL_JOB_HOUR: get('EMAIL_JOB_HOUR').required().asInt(),
  EMAIL_JOB_MINUTE: get('EMAIL_JOB_MINUTE').required().asInt(),

  TIMEZONE: get('TIMEZONE').default('UTC').asString(),

  SMTP_HOST: get('SMTP_HOST').required().asString(),
  SMTP_PORT: get('SMTP_PORT').required().asInt(),
  SMTP_SECURE: get('SMTP_SECURE').default('true').asBool(),
  SMTP_USER: get('SMTP_USER').required().asString(),
  SMTP_PASS: get('SMTP_PASS').required().asString(),

};
