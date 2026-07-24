export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#050816] text-white">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <p className="text-white/60 text-xl">Page not found</p>
        <a href="/" className="mt-6 inline-block text-primary underline">Go back home</a>
      </div>
    </div>
  );
}
