
export class RegisterDto {

    private constructor(
        public name: string,
        public email: string,
        public password: string,
    ){}

    static create( object: {[key: string]: any } ): [string | undefined, RegisterDto | undefined ]{
        const { name, email, password } = object;
        
        if ( !name ) return [`Missing 'name'`, undefined]
        if ( !email ) return [`Missing 'email'`, undefined]
        if ( !password ) return [`Missing 'password'`, undefined]
        if ( password.length < 6 ) return [`'password' too short, min length 6`, undefined]
        
        return [ undefined, new RegisterDto(name, email.toLowerCase(), password) ];
    }

}