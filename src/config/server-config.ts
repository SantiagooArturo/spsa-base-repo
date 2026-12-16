export const ServerConfig = {
    // Se leen directo y son opcionales: si faltan, la app igual arranca.
    // Para hacerlas obligatorias, declaralas en src/config/env.ts.
    databaseURL: process.env.DATABASE_URL ?? "",
    baseUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
    betterAuthSecret: process.env.BETTER_AUTH_SECRET ?? "",
    info: {
        name: "App API",
        version: "1.0.0",
        description: "App API",
    },
    /** Single sanctioned read of the Node built-in. */
    isProduction: process.env.NODE_ENV === "production",
    isDevelopment: process.env.NODE_ENV === "development",
} as const;
