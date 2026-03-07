import { ReactNode } from "react";
import bgGradient from "@/assets/images/bg-gradient.png";

interface GlassContainerProps {
  children: ReactNode;
}

export function GlassContainer({ children }: GlassContainerProps) {
  return (
    <div 
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat relative flex flex-col"
      style={{ backgroundImage: `url(${bgGradient})` }}
    >
      {/* Optional overlay to make content more readable */}
      <div className="absolute inset-0 bg-white/10 mix-blend-overlay pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col w-full min-h-screen">
        {children}
      </div>
    </div>
  );
}