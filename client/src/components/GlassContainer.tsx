import { ReactNode } from "react";
import bgRedGradient from "@/assets/images/bg-red-gradient.png";

interface GlassContainerProps {
  children: ReactNode;
}

export function GlassContainer({ children }: GlassContainerProps) {
  return (
    <div 
      className="min-h-screen w-full bg-cover bg-center bg-no-repeat relative flex flex-col"
      style={{ backgroundImage: `url(${bgRedGradient})` }}
    >
      <div className="absolute inset-0 bg-red-950/5 mix-blend-multiply pointer-events-none" />
      
      <div className="relative z-10 flex-1 flex flex-col w-full min-h-screen overflow-x-hidden">
        {children}
      </div>
    </div>
  );
}