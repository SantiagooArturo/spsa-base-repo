export const ClientConfig = {
    // Opcional: si falta en el .env se usa localhost.
    baseUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
} as const;
