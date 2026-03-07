import { Link, useLocation } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import schoolLogo from "@assets/images_1772847759239.jpg";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        title: "Missing fields",
        description: "Please enter both email and password.",
        variant: "destructive",
      });
      return;
    }
    
    // Simple role detection logic for mockup
    if (email.toLowerCase().includes("teacher")) {
      toast({ title: "Welcome back, Professor!", description: "Accessing teacher dashboard." });
      setLocation("/teacher-dashboard");
    } else {
      toast({ title: "Welcome back!", description: "Accessing student dashboard." });
      setLocation("/student-dashboard");
    }
  };

  return (
    <GlassContainer>
      <header className="w-full p-6 flex justify-between items-center">
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/30 transition-colors">
          <img src={schoolLogo} alt="NCBII Logo" className="w-10 h-10 object-contain rounded-full" />
          <span className="font-display font-semibold text-xl text-foreground/90">NCBII</span>
        </div>
        
        <div className="flex gap-4">
          <Link href="/">
            <Button variant="ghost" className="glass-button-outline rounded-xl font-medium text-foreground/80 hover:text-foreground">
              Log in
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="glass-button rounded-xl font-medium">
              Sign up
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-12 lg:gap-24">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left max-w-xl animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="glass-panel p-4 rounded-full mb-8 transform hover:scale-105 transition-transform duration-500 shadow-2xl overflow-hidden">
            <img src={schoolLogo} alt="NCBII Big Logo" className="w-48 h-48 md:w-64 md:h-64 object-contain" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-display text-foreground/90 drop-shadow-sm mb-4 leading-tight">
            Elevate with <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-red-800">NCBII Portal</span>
          </h1>
          <p className="text-lg md:text-xl text-foreground/70 font-medium max-w-md">
            The official academic gateway for North Coast Bohol Institute, Inc. students and educators.
          </p>
        </div>

        <div className="w-full max-w-md animate-in fade-in slide-in-from-right-8 duration-700 delay-150">
          <div className="glass-panel rounded-[2rem] p-8 sm:p-10 shadow-2xl backdrop-blur-2xl">
            <div className="mb-8">
              <h2 className="text-3xl font-bold font-display text-foreground/90 mb-2">Portal Login</h2>
              <p className="text-foreground/60">Enter "teacher" in email to see teacher view</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 pl-1" htmlFor="email">Email</label>
                <Input id="email" type="email" placeholder="email@ncbii.edu" className="glass-input h-14 rounded-xl text-lg" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 pl-1" htmlFor="password">Password</label>
                <Input id="password" type="password" placeholder="••••••••" className="glass-input h-14 rounded-xl text-lg" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>
              <Button type="submit" className="w-full h-14 text-lg rounded-xl glass-button mt-4 font-semibold tracking-wide">Sign In</Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-foreground/60">Don't have an account? <Link href="/signup"><span className="text-primary font-semibold hover:text-primary/80 cursor-pointer transition-colors">Create account</span></Link></p>
            </div>
          </div>
        </div>
      </main>
    </GlassContainer>
  );
}