/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Esto permitirá que el build se complete aunque haya warnings de ESLint
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Esto es más agresivo - ignora errores de TypeScript (no recomendado para producción)
    // ignoreBuildErrors: true,
  },
}

module.exports = nextConfig