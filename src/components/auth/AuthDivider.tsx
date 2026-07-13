export function AuthDivider() {
  return (
    <div className="my-5 flex items-center gap-3" role="separator">
      <div className="h-px flex-1 bg-border" />
      <span className="text-xs text-ink-muted">OR</span>
      <div className="h-px flex-1 bg-border" />
    </div>
  );
}
