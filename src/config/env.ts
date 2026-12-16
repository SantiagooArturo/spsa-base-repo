import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/**
 * VARIABLES DE ENTORNO DE LA APP
 *
 * Este archivo empieza VACÍO a propósito: la app arranca sin ninguna variable obligatoria.
 *
 * Cómo funciona:
 * - Cada variable que declares aquí se vuelve OBLIGATORIA.
 * - Si está declarada aquí y NO está en tu archivo .env (o está vacía o con un formato
 *   que no cumple la regla), la app NO arranca y el build falla con un error como:
 *       ❌ Invalid environment variables: { DATABASE_URL: [ 'Invalid input' ] }
 *   Ese error no es un bug: significa "te falta esta variable en el .env".
 * - Por eso: declara una variable aquí SOLO cuando ya la tengas en tu .env.
 *
 * Para agregar una variable (ejemplo con la base de datos de Neon):
 *   1. En .env:          DATABASE_URL="postgresql://..."   (una sola línea, entre comillas)
 *   2. En .env.example:  DATABASE_URL=""                    (solo el nombre, nunca el valor)
 *   3. Aquí, en server:  DATABASE_URL: z.url(),
 *   4. Aquí, en runtimeEnv: DATABASE_URL: process.env.DATABASE_URL,
 *
 * server  → variables secretas, solo las lee el servidor (llaves, base de datos).
 * client  → variables públicas, deben empezar con NEXT_PUBLIC_ (las ve el navegador).
 *
 * Variables que se suelen usar (descomenta cuando las tengas en el .env):
 *   DATABASE_URL: z.url(),                      // base de datos Postgres (Neon)
 *   BETTER_AUTH_SECRET: z.string().min(32),     // llave de Better Auth (openssl rand -base64 32)
 *   NEXT_PUBLIC_APP_URL: z.url(),               // URL de la app (client)
 *   GEMINI_API_KEY: z.string(),                 // IA
 */
export const env = createEnv({
    server: {
        // Aquí van las variables del servidor.
    },
    client: {
        // Aquí van las variables públicas (NEXT_PUBLIC_...).
    },
    runtimeEnv: {
        // Por cada variable declarada arriba: NOMBRE: process.env.NOMBRE,
    },
    emptyStringAsUndefined: true,
});
