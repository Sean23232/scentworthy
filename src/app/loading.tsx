export default function Loading() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center">
      <p className="font-display animate-pulse text-3xl text-taupe-dark">ScentWorthy</p>
      <div className="mt-6 h-px w-32 overflow-hidden bg-beige">
        <div className="animate-line h-px w-full bg-taupe-dark" />
      </div>
    </div>
  );
}
