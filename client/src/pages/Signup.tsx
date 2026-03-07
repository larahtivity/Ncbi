import { Link, useLocation } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import schoolLogo from "@/assets/images/school-logo.png";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      toast({
        title: "Missing fields",
        description: "Please fill out all fields to create an account.",
        variant: "destructive",
      });
      return;
    }
    
    // Mockup signup functionality
    toast({
      title: "Account Created!",
      description: `Welcome to Nexus Academy, ${name}!`,
    });
    // Redirect to home (login) or dashboard
    setTimeout(() => setLocation("/"), 1500);
  };

  return (
    <GlassContainer>
      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center">
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/30 transition-colors">
          <img src={schoolLogo} alt="School Logo" className="w-8 h-8 object-contain" />
          <span className="font-display font-semibold text-lg text-foreground/90">Nexus Academy</span>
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

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        
        <div className="w-full max-w-lg animate-in zoom-in-95 fade-in duration-500">
          <div className="glass-panel rounded-[2rem] p-8 sm:p-10 shadow-2xl backdrop-blur-2xl">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold font-display text-foreground/90 mb-2">Create Account</h2>
              <p className="text-foreground/60">Join Nexus Academy today</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">
              
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  type="button"
                  variant={role === "student" ? "default" : "outline"}
                  className={`h-12 rounded-xl text-md font-semibold transition-all ${role === "student" ? "glass-button" : "glass-button-outline"}`}
                  onClick={() => setRole("student")}
                >
                  Student
                </Button>
                <Button 
                  type="button"
                  variant={role === "teacher" ? "default" : "outline"}
                  className={`h-12 rounded-xl text-md font-semibold transition-all ${role === "teacher" ? "glass-button" : "glass-button-outline"}`}
                  onClick={() => setRole("teacher")}
                >
                  Teacher
                </Button>
              </div>

              <div className="space-y-2 mt-4">
                <label className="text-sm font-medium text-foreground/80 pl-1" htmlFor="name">
                  Full Name
                </label>
                <Input 
                  id="name"
                  type="text" 
                  placeholder="John Doe" 
                  className="glass-input h-12 rounded-xl px-4"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  data-testid="input-signup-name"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 pl-1" htmlFor="email">
                  Email Address
                </label>
                <Input 
                  id="email"
                  type="email" 
                  placeholder={role === "student" ? "student@nexus.edu" : "teacher@nexus.edu"} 
                  className="glass-input h-12 rounded-xl px-4"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="input-signup-email"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground/80 pl-1" htmlFor="password">
                  Password
                </label>
                <Input 
                  id="password"
                  type="password" 
                  placeholder="Create a strong password" 
                  className="glass-input h-12 rounded-xl px-4"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  data-testid="input-signup-password"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-14 text-lg rounded-xl glass-button mt-6 font-semibold tracking-wide"
                data-testid="button-submit-signup"
              >
                Sign Up
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-foreground/60">
                Already have an account?{" "}
                <Link href="/">
                  <span className="text-primary font-semibold hover:text-primary/80 transition-colors cursor-pointer">
                    Log in
                  </span>
                </Link>
              </p>
            </div>
          </div>
        </div>

      </main>
    </GlassContainer>
  );
}