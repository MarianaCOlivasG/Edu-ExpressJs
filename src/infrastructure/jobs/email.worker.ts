

import { Worker } from 'bullmq';
import { redis } from '../../presentation/redis';
import { NodemailerService } from '../emails/nodemailer.service';

const emailService = new NodemailerService();


export const dummyEmailWorker = new Worker(
  'email-job-queue',
  async (job) => {

    const { to } = job.data;

    console.log('[JOB] Sending dummy email to:', to);

    // const users = await MySQLDatabase
    //   .getDataSource()
    //   .getRepository(User)
    //   .find({
    //     where: { is_active: true },
    //     select: ['email', 'name'],
    //   });

    await emailService.sendTemplateEmail({
      to,
      subject: 'Titulo',
      template: 'welcome',
      context: {
        name: 'Este correo fue enviado por un job programado',
      },
    });

  },
  {
    connection: redis,
  }
);
