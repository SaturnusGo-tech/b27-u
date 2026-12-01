export function resolveExecutorInitial(displayName: string): string {
  return displayName.trim().charAt(0).toUpperCase() || "•";
}
