export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-brand-light/20 via-white to-brand/10 dark:from-neutral-950 dark:via-neutral-950 dark:to-brand-dark/20 px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-sm p-8 shadow-xl shadow-brand/5">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-white font-bold text-lg">
            B
          </div>
          <h1 className="text-xl font-semibold text-neutral-900 dark:text-white">
            Bayan
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            Car diagnostics & workshop dashboard
          </p>
        </div>
        {children}
      </div>
    </div>
  );
}
