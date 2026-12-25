export const serverConfig = {
  port: Number.parseInt(process.env['PORT'] || '3000', 10),
  host: '0.0.0.0',
  isProduction: process.env['NODE_ENV'] === 'production',
  adminEmails: (process.env['ADMIN_EMAILS'] || '')
    .split(',')
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
};

export function isAdminUser(role: string, email: string): boolean {
  if (role === 'admin') return true;
  if (!email) return false;
  return serverConfig.adminEmails.includes(email.trim().toLowerCase());
}
