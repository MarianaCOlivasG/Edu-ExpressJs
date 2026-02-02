import { JwtAdapter } from "../../../config/jwt";
import { LoginDto } from "../../dtos/auth";
import { CustomError } from "../../errors";
import { AuthRepository } from "../../repositories";

interface UserAccessToken {
  status: boolean;
  accessToken: string;
  user: {
    uid: string;
    name: string;
    email: string;
  };
}

type SignToken = (payload: Object, duration?: number) => Promise<string | null>;

interface LoginUserUseCase {
  execute(loginUserDto: LoginDto): Promise<UserAccessToken>;
}

export class LoginUser implements LoginUserUseCase {

  constructor(
    private readonly authRepository: AuthRepository,
    private readonly signToken: SignToken = JwtAdapter.generateToken,
  ) {}

  async execute(loginUserDto: LoginDto): Promise<UserAccessToken> {
    const user = await this.authRepository.login(loginUserDto);


    const accessToken = await this.signToken({ 
      uid: user.uid, 
      email: user.email
    });

    if (!accessToken) throw CustomError.internalServer('Error generating accessToken');

    return {
      status: true,
      accessToken,
      user: { 
        uid: user.uid,
        name: user.name,
        email: user.email,
      }
    };
  }
}
