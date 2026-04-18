export default function LoadingSpinner({ size = 18 }: { size?: number }) {
  return (
    <span
      className="inline-block animate-spin rounded-full border-2 border-slate-300 border-t-primary"
      style={{ width: size, height: size }}
      aria-label="Loading"
    />
  );
}
