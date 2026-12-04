# Ejecutar este script en PowerShell dentro de la carpeta controllabs
# Reemplaza <TU_USUARIO> y <TU_REPO> antes de ejecutar

git init
git branch -M main
git remote add origin https://github.com/cesarvega2604-byte/API_REST_EXPRESS.git

# Commit 1 - Sesion 1
git add .gitignore .env.example package.json SUBIR_A_GITHUB_POR_SESION.ps1
git commit -m "feat(sesion-1): estructura base y configuracion del proyecto"

# Commit 2 - Sesion 2
git add tsconfig.json src/app.ts src/server.ts
git commit -m "feat(sesion-2): configuracion typescript, app express y servidor"

# Commit 3 - Sesion 3
git add src/middlewares/logger.middleware.ts src/dtos/loan.dto.ts src/middlewares/validateLoan.middleware.ts src/errors/domain.error.ts src/middlewares/errorHandler.middleware.ts
git commit -m "feat(sesion-3): middlewares de auditoria, validacion dto y manejo global de errores"

# Commit 4 - Sesion 4
git add controllabs.sql src/repositories/loan.repository.ts src/repositories/in-memory-loan.repository.ts
git commit -m "feat(sesion-4): esquema sql relacional, contrato de repositorio y repositorio en memoria"

# Commit 5 - Sesion 5
git add prisma/schema.prisma src/repositories/prisma-loan.repository.ts src/services/loan.service.ts src/container.ts src/controllers/loan.controller.ts src/routes/loan.routes.ts src/routes/index.ts
git commit -m "feat(sesion-5): persistencia con postgresql y prisma orm"

# Commit 6 - Sesion 6
git add prisma/patches/add_user_password_hash.sql src/auth/ src/repositories/user.repository.ts src/repositories/prisma-user.repository.ts src/dtos/auth.dto.ts src/services/auth.service.ts src/middlewares/validateAuth.middleware.ts src/auth-container.ts src/controllers/auth.controller.ts src/routes/auth.routes.ts src/middlewares/auth.middleware.ts
git commit -m "feat(sesion-6): autenticacion jwt y autorizacion rbac"

# Subir todos los commits a GitHub
git push -u origin main
