

import express, { Express, Router } from 'express';
import path from 'path';
import http from 'http';
import cors from 'cors';
import morgan from 'morgan';

interface Options {
    port?: number;
    host?: string;
    routes: Router
}

export class Server {

    public readonly app: Express = express();
    public readonly port: number;
    public readonly host: string;
    public readonly routes: Router;
    private readonly server = http.createServer(this.app);

    constructor(options: Options) {
        const { host = '127.0.0.1', port = 3500, routes } = options;
        this.host = host;
        this.port = port;
        this.routes = routes;
    }

    async start() {

        try {
            // Middleware
            this.app.use(express.json());
            this.app.use(express.urlencoded({ extended: true }));
            this.app.use(cors());

            this.app.use(morgan('dev'));

            this.app.use(express.static(path.resolve(__dirname, './public')));

            // Rutas
            this.app.use(this.routes);

            // Manejo de errores
            this.app.use((err: any, _req: any, res: any, _next: any) => {
                console.error(err.stack);
            });

            this.server.listen(this.port, this.host, () => {
                console.log(`Server is running on HOST ${this.host} - PORT ${this.port}`);
            });
            
        } catch (error) {
            console.error("Failed to start the server:", error);
            process.exit(1);
        }
    }

}