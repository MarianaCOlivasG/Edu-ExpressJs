
export class VerifyAccountDto {

    private constructor(
        public uid: string,
        public verification_code: string,
    ){}

    static create( object: {[key: string]: any } ): [string | undefined, VerifyAccountDto | undefined ]{
        const { uid, verification_code } = object;
       
        if ( !uid ) return [`Missing 'uid'`, undefined]
        if ( !verification_code ) return [`Missing 'verification_code'`, undefined]
        if ( verification_code.length != 6 ) return [`'verification_code' should be length 6`, undefined]

        return [ undefined, new VerifyAccountDto(uid, verification_code) ];
    }

}