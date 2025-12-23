import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black font-sans">
      <header className="max-w-5xl mx-auto px-8 py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image src="/next.svg" alt="logo" width={36} height={36} priority />
          
        </div>
       
      </header>

      <main className="max-w-5xl mx-auto px-8 py-20">
        <section className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1">
            <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight text-slate-900 dark:text-white">
              Gérez votre argent. Simplement.
            </h2>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300 max-w-xl">
              MoneyLoop vous aide à suivre vos dépenses, planifier vos objectifs et
              prendre de meilleures décisions financières — tout en restant rapide et sécurisé.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                href="/sign-up"
                className="inline-block bg-[#6c47ff] text-white rounded-full px-6 py-3 font-medium"
              >
                Commencer gratuitement
              </Link>
              <Link
                href="/sign-in"
                className="inline-block border border-slate-300 rounded-full px-6 py-3 text-slate-700"
              >
                Démo / Se connecter
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md bg-white rounded-xl shadow-md p-6">
            <h3 className="font-semibold text-slate-800 mb-3">Aperçu rapide</h3>
            <ul className="space-y-3 text-slate-600">
              <li>• Suivi automatique des transactions</li>
              <li>• Budgets et alertes personnalisées</li>
              <li>• Rapports et objectifs visuels</li>
            </ul>
            <div className="mt-6">
              <Image src="/next.svg" alt="screenshot" width={320} height={80} className="dark:invert" />
            </div>
          </div>
        </section>

        <footer className="mt-20 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} MoneyLoop — Tous droits réservés
        </footer>
      </main>
    </div>
  );
}
