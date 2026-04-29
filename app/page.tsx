import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 p-4 text-center">
      <div className="absolute left-10 top-20 animate-pulse text-6xl opacity-50 sm:text-8xl">🤡</div>
      <div className="absolute right-10 top-40 animate-bounce text-5xl opacity-50 sm:text-7xl">🤔</div>
      
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 rounded-[2.5rem] border-4 border-white/20 bg-white/90 p-8 shadow-2xl backdrop-blur-md sm:p-12 text-slate-900">
        <div className="absolute -top-16 flex h-32 w-32 items-center justify-center rounded-full bg-white shadow-xl">
          <span className="text-7xl animate-bounce">👑</span>
        </div>

        <div className="mt-12 space-y-4">
          <h1 className="text-5xl font-black tracking-tight sm:text-7xl">
            Chomu <br className="sm:hidden" />
            <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Detector™</span>
          </h1>
          <p className="text-lg font-bold text-slate-600 sm:text-2xl">Are you a Smart Human 😎 or a Legend Chomu 👑?</p>
        </div>

        <Link href="/quiz" className="w-full sm:w-auto">
          <Button size="lg" className="h-16 w-full rounded-full bg-slate-900 px-10 text-xl font-bold text-white transition-all hover:scale-105 hover:bg-slate-800 sm:w-auto">
            Start the Test Now 🚀
          </Button>
        </Link>
      </div>
    </main>
  );
}