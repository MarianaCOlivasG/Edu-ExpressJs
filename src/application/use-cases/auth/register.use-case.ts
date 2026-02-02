import { JwtAdapter } from "../../../config/jwt";
import { RegisterDto } from "../../dtos/auth";
import { CustomError } from "../../errors";
import { AuthRepository } from "../../repositories";
import { EmailService } from "../../services/email.service";

interface UserAccessToken {
  status: boolean;
  accessToken: string;
  user: {
    uid: string,
    name: string,
    email: string,
  };
}
type SignToken = (payload: Object, duration?: number) => Promise<string | null>;

interface RegisterUserUseCase {
  execute( registerUserDto: RegisterDto ): Promise<UserAccessToken>;
}

export class RegisterUser implements RegisterUserUseCase {
  constructor(
    private readonly authRepository: AuthRepository,
    private readonly emailService: EmailService,    
    private readonly signToken: SignToken = JwtAdapter.generateToken,
  ) {}

  async execute(registerUserDto: RegisterDto): Promise<UserAccessToken> {
    const user = await this.authRepository.register(registerUserDto);

    const accessToken = await this.signToken({
      uid: user.uid,
    });

    if (!accessToken) throw CustomError.internalServer("Error generating accessToken");

    await this.emailService.sendTemplateEmail({
      to: user.email,
      subject: 'Bienvenida',
      template: 'welcome',
      context: {
        name: user.name,
      },
    });

    return {
      status: true,
      accessToken,
      user: {
        uid: user.uid,
        name: user.name,
        email: user.email,
      },
    };
  }
}
