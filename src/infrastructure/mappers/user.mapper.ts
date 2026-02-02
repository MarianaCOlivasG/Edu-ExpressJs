import { CustomError } from "../../application/errors";
import { UserEntity } from "../../domain/entities/user.entity";

export class UserMapper {

    static userEntityFromObject(obj: { [key: string]: any }) {

        const { 
            uid,
            name,
            email,
            password,
            is_active,
        } = obj;

        if (!uid) throw CustomError.badRequest(`'uid' is missing`);
        if (!name) throw CustomError.badRequest(`'name' is missing`);
        if (!email) throw CustomError.badRequest(`'email' is missing`);
        if (!password) throw CustomError.badRequest(`'password' is missing`);

        return new UserEntity(
            uid,
            name,
            email,
            password,
            is_active,
        );
    }
}
