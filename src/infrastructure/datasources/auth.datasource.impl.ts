import { MySQLDatabase } from './../../data/mysql/mysql-database';
import { QueryRunner, EntityTarget } from "typeorm";
import { User } from "../../data/mysql/entities/user.entity";
import { AuthDatasource } from "../../application/datasources";
import { BcryptAdapter } from "../../config/bcrypt";
import { LoginDto, RegisterDto, VerifyAccountDto } from "../../application/dtos/auth";
import { UserEntity } from "../../domain/entities/user.entity";
import { CustomError } from "../../application/errors";
import { UserMapper } from "../mappers";


type HashFunction = (password: string) => string;
type CompareFunction = (password: string, hashed: string) => boolean;

export class AuthDatasourceImpl implements AuthDatasource {
    constructor(
        private readonly hashPassword: HashFunction = BcryptAdapter.hash,
        private readonly comparePassword: CompareFunction = BcryptAdapter.compare,
    ) {}

    async login(loginDto: LoginDto): Promise<UserEntity> {

        const { email, password } = loginDto;

        const queryRunner = MySQLDatabase.getDataSource().createQueryRunner();
        await queryRunner.connect();
        
        try {
            const user = await this.findUser(queryRunner, email);

            if (!user) {
                throw CustomError.badRequest(`Credenciales incorrectas.`);
            }

            this.validatePassword(password, user.password!);

            await queryRunner.release();

            return UserMapper.userEntityFromObject({ ...user });

        } catch (error) {
            console.log(error);
            if (error instanceof CustomError) {
                throw error;
            }
            throw CustomError.internalServer();
        }
    }

    private async findUser(queryRunner: QueryRunner, username: string) {
        return await queryRunner.manager.findOne(User, {
            where: [
                // { username: username.toLowerCase(), is_active: true },
                { email: username.toLowerCase(), is_active: true }
            ],
            select: {
                uid: true,
                name: true,
                email: true,
                password: true,
                is_active: true,
            }
        });
    }

    private validatePassword(password: string, hashedPassword: string) {
        const isMatching = this.comparePassword(password, hashedPassword);
        if (!isMatching) {
            throw CustomError.badRequest('Credenciales incorrectas.');
        }
    }

    async register( registerUserDto: RegisterDto ): Promise<UserEntity> {
        const { name, email, password } = registerUserDto;
    
        const queryRunner = MySQLDatabase.getDataSource().createQueryRunner();
        await queryRunner.connect();
    
        try {
            await queryRunner.startTransaction();
    
            const userdb = await queryRunner.manager.findOne(User, {
                where: [
                    // { username: email.toLowerCase() },
                    { email: email.toLowerCase() }
                ],
            });
    
            if (userdb) {
                throw CustomError.badRequest(`Ya existe un usuario con el email '${email.toLowerCase()}'`);
            }
    
            const user = queryRunner.manager.create(User, {
                name,
                email,
                password: this.hashPassword(password),
            });
    
            await queryRunner.manager.save(user);
    
            await queryRunner.commitTransaction();

            return UserMapper.userEntityFromObject({ ...user });
    
        } catch (error) {
            console.log(error);
            await queryRunner.rollbackTransaction();
            if (error instanceof CustomError) {
                throw error;
            }
            throw CustomError.internalServer();
        } finally {
            await queryRunner.release();
        }
    }


}
