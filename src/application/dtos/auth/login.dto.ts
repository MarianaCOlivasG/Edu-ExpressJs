
export class LoginDto {

    private constructor(
        public email: string,
        public password: string,
    ){}


    static create(object: { [key: string]: any }): [string | undefined, LoginDto | undefined] {
        
        const { email, password } = object;

        if (!email) return ["Missing 'email'", undefined];
        if (!password) return ["Missing 'password'", undefined];
        if (password.length < 6) return ["'password' too short, min length 6", undefined];

        return [undefined, new LoginDto(email.toLowerCase(), password)];
    }


}