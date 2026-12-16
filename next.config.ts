import type { NextConfig } from "next";

// Valida al arrancar (pnpm dev / pnpm build) las variables declaradas en src/config/env.ts.
// Si falta alguna en el .env, se detiene aquí con el nombre de la variable.
import "./src/config/env";

const nextConfig: NextConfig = {
    serverExternalPackages: ["pg"],
};

export default nextConfig;
