import { EmailService } from '../../application/services/email.service';
import { transporter } from '../../config/mailer';


interface EmailOptions {
  to: string | string[];
  subject: string;
  template: string;
  context: Record<string, any>;
  from?: string;
}

export class NodemailerService implements EmailService {
  
 
  async sendTemplateEmail({
    to,
    subject,
    template,
    context,
    from = 'No Reply <no-reply@tuapp.com>',
  }: EmailOptions): Promise<boolean> {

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
