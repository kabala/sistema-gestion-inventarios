# Sistema de Gestion de Inventarios

Aplicacion web basica para gestionar productos, proveedores y ordenes de compra. El backend esta hecho con ASP.NET Core Web API, el frontend con Angular y la base de datos local usa SQLite.

## Tecnologias

- ASP.NET Core / .NET 10
- Entity Framework Core
- SQLite
- Angular
- npm

## Requisitos previos

Instalar antes de ejecutar el proyecto:

- .NET 10 SDK
- Node.js 20 o superior
- npm
- Visual Studio 2022 o superior, opcional pero recomendado para abrir la solucion

## Estructura del proyecto

- `AngularApp1.Server`: backend ASP.NET Core Web API.
- `angularapp1.client`: frontend Angular.
- `AngularApp1.slnx`: solucion principal del proyecto.

## Ejecucion local desde Visual Studio

1. Abrir `AngularApp1.slnx`.
2. Establecer `AngularApp1.Server` como proyecto de inicio si no lo esta.
3. Ejecutar con `F5` o `Ctrl+F5`.
4. Visual Studio iniciara el backend y el proxy del frontend Angular.

El frontend normalmente queda disponible en:

```text
https://localhost:53687
```

El backend normalmente queda disponible en:

```text
https://localhost:7250
http://localhost:5074
```

## Ejecucion local desde terminal

Desde la raiz del repositorio, instalar dependencias del frontend:

```bash
cd angularapp1.client
npm install
```

En otra terminal, restaurar y ejecutar el backend:

```bash
cd AngularApp1.Server
dotnet restore
dotnet run
```

Luego iniciar el frontend:

```bash
cd angularapp1.client
npm start
```

Abrir la URL que indique Angular. Por configuracion del proyecto suele ser:

```text
https://localhost:53687
```

## Base de datos y seeding inicial

La aplicacion usa SQLite con esta cadena de conexion:

```json
"InventarioDatabase": "Data Source=inventario.db"
```

El archivo `inventario.db` se crea automaticamente dentro de `AngularApp1.Server` cuando la aplicacion arranca por primera vez.

Al iniciar el backend, `Program.cs` ejecuta:

```csharp
db.Database.Migrate();
SeedDatosIniciales(db);
```

Esto significa:

1. Se aplican automaticamente las migraciones pendientes.
2. Se insertan datos iniciales si las tablas estan vacias.

La migracion inicial tambien contiene datos de ejemplo mediante `InsertData`:

- 2 proveedores.
- 3 productos.
- 2 ordenes de compra.

Ademas, `SeedDatosIniciales` funciona como respaldo para el caso en que la base ya exista pero alguna tabla haya quedado vacia.

Datos iniciales esperados:

Proveedores:

- Suministros del Norte
- Comercial del Sur

Productos:

- Martillo
- Destornillador
- Taladro

Ordenes de compra:

- Orden para Martillo, cantidad 10
- Orden para Taladro, cantidad 5

## Regenerar la base de datos local

Si se quiere empezar desde cero con los datos iniciales, detener la aplicacion y borrar estos archivos dentro de `AngularApp1.Server` si existen:

```text
inventario.db
inventario.db-shm
inventario.db-wal
```

Despues iniciar de nuevo el backend. La aplicacion recreara la base, aplicara la migracion inicial y cargara los datos seed.

## Migraciones

Para crear una nueva migracion despues de cambiar los modelos:

```bash
cd AngularApp1.Server
dotnet ef migrations add NombreDeLaMigracion --output-dir Data\Migrations
```

Para aplicar migraciones manualmente:

```bash
dotnet ef database update
```

Normalmente no hace falta ejecutar `database update` manualmente, porque la aplicacion llama `db.Database.Migrate()` al arrancar.

## Funcionalidades

- Productos: listar, crear, editar y eliminar.
- Proveedores: listar, crear, editar y eliminar.
- Ordenes de compra: listar, crear y eliminar.
- Carga automatica de listados al entrar a cada ruta.
- Estados basicos de carga, error y lista vacia.

## Rutas principales del frontend

- `/productos`
- `/proveedores`
- `/ordenes`

## Verificar compilacion

Frontend:

```bash
cd angularapp1.client
npm run build
```

Backend:

```bash
dotnet build AngularApp1.Server\AngularApp1.Server.csproj
```

Si el backend esta ejecutandose y bloquea archivos en `bin`, se puede validar compilacion en una carpeta temporal:

```bash
dotnet build AngularApp1.Server\AngularApp1.Server.csproj -o C:\tmp\AngularApp1ServerBuild
```

## Versionador de codigo

Para cumplir el requisito de subir a un versionador, inicializar Git y publicar en GitHub, GitLab, Bitbucket o Azure Repos.

Desde la raiz del proyecto:

```bash
git init
git add .
git commit -m "Sistema de gestion de inventarios"
git branch -M main
git remote add origin URL_DEL_REPOSITORIO
git push -u origin main
```
