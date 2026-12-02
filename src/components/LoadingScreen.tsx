import { useEffect, useState } from "react";
import logo from "@/assets/brandyatra-logo.png";

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(onLoadingComplete, 320);
    }, 850);

    return () => clearTimeout(exitTimer);
  }, [onLoadingComplete]);

  const handleDismiss = () => {
    setIsExiting(true);
    setTimeout(onLoadingComplete, 180);
  };

  return (
    <div
      onClick={handleDismiss}
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background cursor-pointer select-none transition-opacity duration-300 ${
        isExiting ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center max-w-xs px-6 text-center space-y-5">
        <img
          src={logo}
          alt="Brandयात्रा"
          className="w-16 h-16 sm:w-20 sm:h-20 object-contain"
        />

        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-foreground font-display">
            Brand<span className="text-primary">यात्रा</span>
          </h2>
          <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.18em]">
            Growth & Brand Engineering
          </p>
        </div>

        <div className="w-32 h-[2px] bg-border rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full animate-shimmer w-1/2" />
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
