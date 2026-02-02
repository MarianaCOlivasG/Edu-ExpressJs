import { transporter } from '../../config/mailer';
import { envs } from '../../config/envs';
import { EmailService } from '../../application/services/email.service';

export class NodemailerServiceImpl implements EmailService {

  async sendTemplateEmail({
    to,
    subject,
    template,
    context,
    from = envs.SMTP_USER,
  }: {
    to: string | string[];
    subject: string;
    template: string;
    context: Record<string, any>;
    from?: string;
  }): Promise<boolean> {

    try {
      await transporter.sendMail({
        from,
        to,
        subject,
        template,
        context,
      } as any);

      return true;
    } catch (error) {
      console.error('Email send error:', error);
      return false;
    }
  }
}
