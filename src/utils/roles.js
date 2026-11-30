export function hasRole(user, role) {
  if (!role) return true;
  const roles = Array.isArray(user?.roles) ? user.roles : [];
  const wanted = String(role).toLowerCase();
  return roles.some((r) => String(r).toLowerCase() === wanted);
}
