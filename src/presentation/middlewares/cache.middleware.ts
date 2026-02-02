import { Request, Response, NextFunction } from 'express';
import { redis } from '../redis';

 // Middleware de cache HTTP con Redis
export const cacheMiddleware = (ttlSeconds = 1800) => {

 // Middleware real que ejecuta Express
  return async (req: Request, res: Response, next: NextFunction) => {

    //Clave única de Redis basada en la URL completa Incluye path + query params
    const key = `cache:${req.originalUrl}`;

    try {

       //Se intenta obtener la respuesta cacheada
      const cached = await redis.get(key);

       //Si existe cache (CACHE HIT)
      if (cached) {

        // Tiempo de vida restante del cache
        const ttl = await redis.ttl(key);

        // Cabecera personalizada que indica cache HIT
        res.setHeader('X-Cache', 'HIT');

        // TTL restante en segundos
        res.setHeader('X-Cache-TTL', ttl.toString());

        // Cache-Control para navegador o CDN
        res.setHeader('Cache-Control', `public, max-age=${ttl}`);

        // Se devuelve la respuesta cacheada. No se ejecuta el controlador
        return res.json(JSON.parse(cached));
      }

        // No existe cache (CACHE MISS)
      res.setHeader('X-Cache', 'MISS');

        // Se guarda la función original res.json
      const originalJson = res.json.bind(res);

       // Se sobrescribe res.json para interceptar la respuesta
      res.json = (body: any) => {

        // Se guarda la respuesta en Redis con TTL
        redis.setex(
          key,
          ttlSeconds,
          JSON.stringify(body)
        );

        // TTL inicial del cache
        res.setHeader('X-Cache-TTL', ttlSeconds.toString());

        // Cache-Control para cliente
        res.setHeader('Cache-Control', `public, max-age=${ttlSeconds}`);

        // Se envía la respuesta real
        return originalJson(body);
      };

       // Continúa el flujo normal al controlador
      next();

    } catch (error) {

       // Si Redis falla, la API sigue funcionando sin cache
      console.error('Redis cache error', error);
      next();
    }
  };
};
