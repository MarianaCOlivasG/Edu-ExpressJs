
import { Request, Response } from 'express';
import { CustomError } from '../../application/errors';
import { AuthRepository } from '../../application/repositories';
import { LoginDto, RegisterDto } from '../../application/dtos/auth';
import { LoginUser, Renew } from '../../application/use-cases/auth';
import { RegisterUser } from '../../application/use-cases/auth/register.use-case';
import { EmailService } from '../../application/services/email.service';


export class AuthController {

    constructor( 
        private readonly authRepository: AuthRepository,
        private readonly emailService: EmailService
    ) 
    {}


    private handleError = ( error: unknown, res: Response ) => {
        if ( error instanceof CustomError ) {
            return res.status(error.statusCode).json({ error, message: error.message, status: false })
        }

        return res.status(500).json({
            error: 'Internal Server Error'
        })
    }


    login = (req: Request, res: Response) => {
        const { role } = req.query;
        const [error, loginUserDto] = LoginDto.create({ ...req.body, role });
        if (error) return res.status(400).json({ error });

        new LoginUser(this.authRepository)
            .execute(loginUserDto!)
            .then(data => res.json(data))
            .catch(error => this.handleError(error, res));
    }

    register = ( req: Request, res: Response ) => {
        const [error, registerDto] = RegisterDto.create(req.body);
        if ( error ) return res.status(400).json({ error });
        new RegisterUser(this.authRepository, this.emailService)
          .execute( registerDto! )
          .then( data => res.json(data) )
          .catch( error => this.handleError(error, res) );
    }


    renew = ( req: Request, res: Response ) => {
        new Renew()
            .execute({ ...req.body.user })
            .then( data => res.json(data) )
            .catch( error => this.handleError(error, res) );

    }



}