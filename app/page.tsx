export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-md px-4">
        <div className="w-full rounded-2xl border border-zinc-200 bg-white p-6 shadow-lg dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 overflow-hidden rounded-full border-2 border-zinc-200 dark:border-zinc-700">
              <img
                src="https://i.pravatar.cc/160"
                alt="Avatar aleatório"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="text-center space-y-1">
              <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
                Bem vindo ao meu universo
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Bora fazer tudo diferente?
              </p>
            </div>

            <div className="mt-4 flex w-full flex-col gap-3 sm:flex-row">
              <button className="h-11 flex-1 rounded-full bg-zinc-900 text-sm font-medium text-zinc-50 transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                Estou pronto
              </button>
              <button className="h-11 flex-1 rounded-full border border-zinc-300 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-100 dark:hover:bg-zinc-800">
                Agora não
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
