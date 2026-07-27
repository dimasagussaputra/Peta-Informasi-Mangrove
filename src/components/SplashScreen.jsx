import { useEffect, useState, useRef, useCallback } from "react";

export default function SplashScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("enter");
  const intervalRef = useRef(null);
  const timerRef = useRef(null);
  const exitTimerRef = useRef(null);
  const doneRef = useRef(false);

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onFinish();
  }, [onFinish]);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProgress((prev) => Math.min(prev + 2, 100));
    }, 40);

    timerRef.current = setTimeout(() => {
      clearInterval(intervalRef.current);
      setProgress(100);
      setPhase("exit");
    }, 2000);

    exitTimerRef.current = setTimeout(finish, 2500);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timerRef.current);
      clearTimeout(exitTimerRef.current);
    };
  }, [finish]);

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-emerald-700 via-emerald-600 to-emerald-500 transition-all duration-500 ${
        phase === "exit" ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
    >
      <div className="w-20 h-20 rounded-full border-2 border-white/30 overflow-hidden shadow-lg mb-5">
        <img
          src="/images/logo kkn tim 75.png"
          alt="Logo KKN Tim 75"
          className="w-full h-full object-cover"
        />
      </div>
      <h1 className="text-2xl font-bold text-white tracking-tight">
        Kawasan Konservasi Mangrove
      </h1>
      <p className="text-sm text-emerald-100 mt-1.5 font-medium">
        KKN-T Mangkang Circular Coast 75
      </p>

      <div className="mt-10 w-48">
        <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-[100ms] ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-center text-white text-xs mt-2 font-medium tabular-nums">
          {progress}%
        </p>
      </div>
    </div>
  );
}
