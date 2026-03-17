import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export function LogoutModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [, setLocation] = useLocation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (isLoggingOut && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (isLoggingOut && countdown === 0) {
      setLocation("/");
    }
  }, [isLoggingOut, countdown, setLocation]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="glass-panel bg-black/80 p-8 rounded-3xl max-w-md w-full border border-white/20 shadow-2xl animate-in zoom-in-95 duration-300 text-center">
        {isLoggingOut ? (
          <div className="space-y-4 py-4">
            <h2 className="text-2xl font-bold text-white mb-2">Logging out...</h2>
            <div className="text-6xl font-display font-bold text-red-500 animate-pulse">{countdown}</div>
            <p className="text-white/60">Please wait</p>
            <Button onClick={() => setIsLoggingOut(false)} variant="ghost" className="mt-4 text-white/70 hover:text-white border border-white/10 w-full">Cancel</Button>
          </div>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-white mb-4">Confirm Logout</h2>
            <div className="bg-red-500/20 border border-red-500/30 p-4 rounded-xl mb-6">
              <p className="text-red-100 text-sm font-medium">
                When you log out, your data is not permanently saved because this is a localhost project. &lt;/yushi&gt;
              </p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button onClick={onClose} variant="ghost" className="text-white/70 hover:text-white hover:bg-white/10 min-w-24 border border-white/10">Cancel</Button>
              <Button onClick={() => setIsLoggingOut(true)} className="glass-button min-w-24 bg-red-600 hover:bg-red-700 text-white font-bold">OK</Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}