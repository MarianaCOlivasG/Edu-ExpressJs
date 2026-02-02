

import nodemailer from 'nodemailer';
import hbs from "nodemailer-express-handlebars";
import path from "path";
import { envs } from './envs';

export const transporter = nodemailer.createTransport({
    host: envs.SMTP_HOST,
    port: Number(envs.SMTP_PORT),
    secure: envs.SMTP_SECURE,
    auth: {
        user: envs.SMTP_USER,
        pass: envs.SMTP_PASS,
    },
});

transporter.use('compile', hbs({
    viewEngine: {
        extname: '.hbs',
        layoutsDir: path.join( __dirname, `../templates/`),
        defaultLayout: false,
        partialsDir: path.join( __dirname, `../templates/`),
    },
    viewPath: path.join( __dirname, `../templates/`),
    extName: '.hbs'
}));

transporter.verify().then(() => {
    'Servidor de correo electrónico OK'
});