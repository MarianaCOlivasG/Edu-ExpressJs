import { AuthDatasource } from "../../application/datasources";
import { LoginDto, RegisterDto, VerifyAccountDto } from "../../application/dtos/auth";
import { AuthRepository } from "../../application/repositories";
import { UserEntity } from "../../domain/entities/user.entity";

export class AuthRepositoryImpl implements AuthRepository {
    
    constructor( 
        private readonly dataSource: AuthDatasource
    ){}
    
    register(registerDto: RegisterDto): Promise<UserEntity> {
        return this.dataSource.register( registerDto );
    }

    login(loginDto: LoginDto): Promise<UserEntity> {
        return this.dataSource.login( loginDto );
    }

}