



export interface EmailOptions {
  to: string | string[];
  subject: string;
  template: string;
  context: Record<string, any>;
  from?: string;
}

export abstract class EmailService {

  abstract sendTemplateEmail(options: EmailOptions): Promise<boolean>;

}

