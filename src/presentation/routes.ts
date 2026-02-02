import { Router } from "express";
import { AuthRoutes } from "./auth/routes";
import { cacheMiddleware } from "./middlewares/cache.middleware";


export class AppRoutes {

    static get routes(): Router {

        const router = Router();

        router.use('/api/auth', AuthRoutes.routes );


        router.get('/api/cache', cacheMiddleware(1800), (req, res) => {

            const arr = [
                { name: 'Mariana Olivas' },
                { name: 'Gabriel Olivas' },
                { name: 'Renata Olivas' },
                { name: 'Salvador Olivas' },
            ]

            res.json({
                status: true,
                arr
            })
        })

        return router;
    }


}