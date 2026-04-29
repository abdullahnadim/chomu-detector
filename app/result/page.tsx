"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toPng } from "html-to-image";
import { useQuizStore } from "@/store/useQuizStore";
import { Button } from "@/components/ui/button";

export default function ResultPage() {
  const router = useRouter();
  const { totalScore, maxPossibleScore, isFinished, resetQuiz } = useQuizStore();
  const [mounted, setMounted] = useState(false);
  const [userName, setUserName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    if (!isFinished && maxPossibleScore > 0) {
      router.push("/");
    }
  }, [isFinished, maxPossibleScore, router]);

  if (!mounted || !isFinished) return null;

  const percentage = Math.round((totalScore / maxPossibleScore) * 100);

  let rankText = "";
  let rankEmoji = "";
  let colorClass = "";

  if (percentage <= 20) {
    rankText = "Smart Human"; rankEmoji = "😎"; colorClass = "text-emerald-500";
  } else if (percentage <= 40) {
    rankText = "Slightly Chomu"; rankEmoji = "🤔"; colorClass = "text-blue-500";
  } else if (percentage <= 60) {
    rankText = "Certified Chomu"; rankEmoji = "😅"; colorClass = "text-yellow-500";
  } else if (percentage <= 80) {
    rankText = "Dangerous Chomu"; rankEmoji = "🤡"; colorClass = "text-orange-500";
  } else {
    rankText = "Legend Chomu"; rankEmoji = "👑"; colorClass = "text-red-500";
  }

  const shareText = `I just took the Chomu Detector test and I am ${percentage}% Chomu (${rankText} ${rankEmoji})! Find out your score!`;

  // --- NEW Certificate Generator Logic using html-to-image ---
  const downloadCertificate = async () => {
    if (!certificateRef.current) return;
    if (!userName.trim()) {
      alert("Please enter your name first so we can make it official! 📜");
      return;
    }

    setIsDownloading(true);
    try {
      // html-to-image renders perfectly with modern CSS
      const dataUrl = await toPng(certificateRef.current, {
        quality: 1.0,
        pixelRatio: 2, // High resolution for sharing
        backgroundColor: '#020617', // Hardcoded slate-950 hex to ensure dark background
        style: {
          fontFamily: "'Outfit', sans-serif"
        }
      });
      
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `${userName || "My"}_Chomu_Certificate.png`;
      link.click();
    } catch (error) {
      console.error("Error generating certificate:", error);
      alert("Oops! Something went wrong generating your certificate.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-slate-950 p-4 text-center">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black"></div>

      <div className="absolute left-10 top-20 animate-bounce text-6xl opacity-30 sm:text-8xl">{rankEmoji}</div>
      <div className="absolute right-10 bottom-20 animate-pulse text-5xl opacity-30 sm:text-7xl">✨</div>

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 rounded-[2.5rem] border-4 border-slate-800 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl sm:p-12 text-white">
        
        <div className="space-y-2">
          <p className="text-xl font-bold text-slate-400 uppercase tracking-widest">Official Test Result</p>
          <h1 className="text-6xl font-black tracking-tight sm:text-8xl">{percentage}%</h1>
        </div>

        <div className="my-4 space-y-2">
          <p className="text-2xl font-bold sm:text-3xl">You are officially a</p>
          <div className="flex flex-col items-center justify-center gap-4">
            <span className="text-7xl">{rankEmoji}</span>
            <span className={`text-4xl font-black uppercase sm:text-5xl ${colorClass}`}>{rankText}</span>
          </div>
        </div>

        {/* --- Certificate Claim Section --- */}
        <div className="w-full mt-6 flex flex-col items-center space-y-4 rounded-2xl bg-slate-800/50 p-6 border border-slate-700">
          <p className="text-lg font-bold text-slate-300">Claim your official certificate:</p>
          <input 
            type="text" 
            placeholder="Enter your name..." 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            className="w-full max-w-xs rounded-xl border-2 border-slate-600 bg-slate-900 px-4 py-3 text-center text-lg font-bold text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none"
            maxLength={20}
          />
          <Button 
            onClick={downloadCertificate} 
            disabled={isDownloading || !userName.trim()}
            size="lg" 
            className="h-14 w-full max-w-xs rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold text-lg px-8 transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            {isDownloading ? "Generating... ⏳" : "Download Certificate 📜"}
          </Button>
        </div>

        <div className="mt-4 flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
          <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
            <Button size="lg" className="h-14 w-full rounded-full bg-green-500 hover:bg-green-600 text-white font-bold text-lg px-8 transition-all hover:scale-105">
              WhatsApp 💬
            </Button>
          </a>
          <Link href="/" onClick={resetQuiz} className="w-full sm:w-auto">
            <Button size="lg" variant="outline" className="h-14 w-full rounded-full border-slate-700 bg-transparent hover:bg-slate-800 text-white font-bold text-lg px-8 transition-all hover:scale-105">
              Retake 🔄
            </Button>
          </Link>
        </div>
      </div>

      {/* --- HIDDEN CERTIFICATE DIV TO CAPTURE --- */}
      <div className="absolute -left-[9999px] top-0">
        <div 
          ref={certificateRef} 
          className="flex flex-col items-center justify-center p-12 text-center w-[1080px] h-[1920px] bg-slate-950 relative overflow-hidden"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {/* Certificate Background Elements */}
          <div className="absolute inset-0 border-[40px] border-slate-900 m-8 rounded-3xl"></div>
          <div className="absolute left-20 top-40 text-[200px] opacity-10">🤡</div>
          <div className="absolute right-20 bottom-40 text-[200px] opacity-10">✨</div>

          {/* Certificate Content */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-12 mt-32">
            <div className="text-[150px]">{rankEmoji}</div>
            
            <div className="space-y-6">
              <h1 className="text-7xl font-black text-slate-400 tracking-widest uppercase">Certificate of Detection</h1>
              <p className="text-4xl font-medium text-slate-500">This strictly scientific document certifies that</p>
            </div>

            <h2 className="text-8xl font-black text-white bg-slate-800 px-16 py-8 rounded-[3rem] border-8 border-slate-700 w-full max-w-[800px] break-words">
              {userName || "Unknown Human"}
            </h2>

            <p className="text-4xl font-medium text-slate-500">has been officially diagnosed as</p>

            <div className="space-y-4">
              <h3 className={`text-[100px] font-black uppercase leading-none ${colorClass}`}>{percentage}%</h3>
              <h4 className={`text-[80px] font-black uppercase tracking-tight ${colorClass}`}>{rankText}</h4>
            </div>

            <div className="mt-32 w-full max-w-[700px] border-t-8 border-slate-800 pt-8 flex justify-between items-end px-10">
              <div className="text-left">
                <p className="text-4xl font-black text-slate-300">ChomuDetector™</p>
                <p className="text-2xl text-slate-600 font-bold tracking-widest uppercase mt-2">100% Accurate</p>
              </div>
              <div className="h-40 w-40 rounded-full bg-red-600/20 border-[8px] border-red-500 flex items-center justify-center rotate-12 relative">
                 <span className="absolute text-5xl font-black text-red-500 uppercase tracking-tighter rotate-[-15deg]">SEAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}