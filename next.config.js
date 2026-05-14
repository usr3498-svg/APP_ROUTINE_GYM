/** @type {import('next').NextConfig} */
const nextConfig = {
  // node:sqlite es nativo de Node 22+, no requiere configuración especial.
  // Si usas Node 18/20 con better-sqlite3, usa: serverExternalPackages: ['better-sqlite3']
};

module.exports = nextConfig;
