import { UserEntity } from "../../domain/entities/user.entity";
import { LoginDto, RegisterDto, VerifyAccountDto } from "../dtos/auth";


export abstract class AuthRepository {

    abstract login( loginDto: LoginDto ): Promise<UserEntity>

    abstract renew?(): Promise<UserEntity>

    abstract register( registerDto: RegisterDto ): Promise<UserEntity>

}