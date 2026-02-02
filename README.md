# API Node.js con Express y TypeScript 

Guía paso a paso para iniciar una API usando **Node.js**, **Express** y **TypeScript**.


## 1. Instalación de dependencias

### Dependencias de runtime

```npm install express```

### Dependencias de desarrollo
```npm install -D typescript ts-node-dev @types/node @types/express```
```npm install -D tsx```



## Inicializar TS
```npx tsc --init```

### Configura tu archivo `tsconfig.json` así:
```
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "rootDir": "src",
    "outDir": "dist",
    "strict": true,
    "esModuleInterop": true
  }
}
```



## Scripts en package.json
```
  "scripts": {
    "dev": "tsnd --respawn --clear src/app.ts",
    "build": "rimraf ./dist && tsc",
    "start": "npm run build && node dist/app.js"
  }
```


## Ejecutar el proyecto

### Modo desarrollo (hot reload)
```npm run dev```


### Compilar y ejecutar en producción
```npm run build```
```npm start```