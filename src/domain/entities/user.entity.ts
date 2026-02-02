


export class UserEntity {

    constructor(
        public uid: string,
        public name: string,
        public email: string,
        public password: string,
        public is_active: string,
    ) {}

}
