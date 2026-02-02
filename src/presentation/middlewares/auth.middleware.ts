import { Request, Response, NextFunction } from "express";
import { MySQLDatabase } from "../../data/mysql";
import { QueryRunner } from "typeorm";
import { JwtAdapter } from "../../config/jwt";
import { User } from "../../data/mysql/entities";

export class AuthMiddleware {

  static validateJwt = async (req: Request, res: Response, next: NextFunction) => {

    const authorization = req.headers['authorization'];
    
    if (!authorization || !authorization.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Invalid or missing accessToken' });
    }

    const accessToken = authorization.split(' ')[1] ?? ':D';
    console.log({accessToken});
    const queryRunner: QueryRunner = MySQLDatabase.getDataSource().createQueryRunner();

    try {

      await queryRunner.connect();

      const payload = await JwtAdapter.validateToken<{ uid: string }>(accessToken);

      if (!payload) {
        return res.status(401).json({ error: 'Invalid accessToken' });
      }

      const user = await queryRunner.manager.findOne(User, {
        where: { uid: payload.uid, is_active: true },
        select: [ 'uid', 'name', 'email', 'password', 'is_active' ]
      });


      if (!user || !user.is_active ) {
        return res.status(401).json({
          error: !user?.is_active ? 'User inactive' : 'Invalid accessToken'
        });
      }

      delete user.password;

      req.body = req.body || {};
      req.body.user = { ...user };

      next();

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Internal server error' });
    } finally {
      await queryRunner.release();
    }
  };

}
