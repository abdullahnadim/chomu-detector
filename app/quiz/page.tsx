"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/store/useQuizStore";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

export default function QuizPage() {
  const router = useRouter();
  // Notice we removed resetQuiz from here!
  const { questions, currentIndex, isFinished, answerQuestion } = useQuizStore();
  const [mounted, setMounted] = useState(false);

  // 1. Just mount the component safely
  useEffect(() => {
    setMounted(true);
  }, []);

  // 2. When finished, ONLY push to results. Don't reset!
  useEffect(() => {
    if (isFinished) {
      router.push("/result");
    }
  }, [isFinished, router]);

  if (!mounted) return null;

  const currentQ = questions[currentIndex];
  const progressPercent = ((currentIndex) / questions.length) * 100;

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-4 text-center">
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center gap-8 rounded-[2.5rem] border-4 border-white/20 bg-white/90 p-8 shadow-2xl backdrop-blur-md sm:p-12">
        
        <div className="w-full space-y-2">
          <div className="flex justify-between text-sm font-bold text-slate-500">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span>{Math.round(progressPercent)}% Detected</span>
          </div>
          <Progress value={progressPercent} className="h-3 bg-slate-200" />
        </div>

        <div className="my-8 min-h-[120px] w-full flex items-center justify-center">
          <h2 className="text-3xl font-black text-slate-800 sm:text-4xl leading-tight">{currentQ.text}</h2>
        </div>

        <div className="flex w-full flex-col gap-4">
          {currentQ.options.map((option, idx) => (
            <Button
              key={idx}
              onClick={() => answerQuestion(option.weight)}
              variant="outline"
              className="h-auto min-h-[4rem] w-full whitespace-normal rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg font-bold text-slate-700 transition-all hover:scale-[1.02] hover:border-purple-500 hover:bg-purple-50 hover:text-purple-700"
            >
              {option.text}
            </Button>
          ))}
        </div>

      </div>
    </main>
  );
}