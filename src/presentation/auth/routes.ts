

import { Router } from "express";
import { AuthDatasourceImpl } from "../../infrastructure/datasources/auth.datasource.impl";
import { AuthRepositoryImpl } from "../../infrastructure/repositories";
import { AuthController } from "./controller";
import { AuthMiddleware } from "../middlewares";
import { NodemailerService } from "../../infrastructure/emails/nodemailer.service";


export class AuthRoutes {

    static get routes(): Router {

        const router = Router();

        const authDataSource = new AuthDatasourceImpl();
        const authRepository = new AuthRepositoryImpl( authDataSource );

        const emailService = new NodemailerService();


        const controller = new AuthController( authRepository, emailService );

        router.post('/login', controller.login );
        router.post('/register', controller.register );
        router.get('/renew', [ AuthMiddleware.validateJwt ], controller.renew );

        return router;
    }


}