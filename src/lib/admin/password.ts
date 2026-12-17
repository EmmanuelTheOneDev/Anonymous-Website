export function validatePasswordChange(next: string, confirm: string): string | null {
  if (!next || !confirm) return "Enter and confirm your new password.";
  if (next !== confirm) return "Passwords do not match.";
  if (next.length < 8) return "Use at least 8 characters.";
  return null;
}
