export function needsAdminRedirect(pathname: string, authenticated: boolean): boolean {
  if (authenticated) return false;
  if (pathname === "/admin/login" || pathname === "/admin/update-password") return false;
  return pathname === "/admin" || pathname.startsWith("/admin/");
}
