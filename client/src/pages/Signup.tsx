import { Link, useLocation } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import schoolLogo from "@assets/ncbi_logo_1772848499536.png";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"student" | "teacher">("student");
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
    
    // Mockup database storage - Get existing users OR initialize empty array
    const storedUsersString = localStorage.getItem("ncbii_users");
    const storedUsers = storedUsersString ? JSON.parse(storedUsersString) : [];
    
    if (storedUsers.some((u: any) => u.email === email && u.role === role)) {
        toast({
            title: "Account exists",
            description: "An account with this email and role already exists. Please log in.",
            variant: "destructive",
        });
        return;
    }

    const newUser = { 
        name, 
        email, 
        password, 
        role, 
        idNumber: `ID-${Math.floor(Math.random() * 10000)}`, // Auto generate ID
        // Add default specific fields to prevent undefined errors
        college: "",
        course: "",
        semester: "" 
    };
    localStorage.setItem("ncbii_users", JSON.stringify([...storedUsers, newUser]));

    toast({
      title: "Account Created!",
      description: `Welcome to NCBII, ${name}! Please complete your profile.`,
    });
    
    // Automatically log them in
    localStorage.setItem("current_user", JSON.stringify(newUser));

    setTimeout(() => {
        if (role === "student") setLocation("/student-profile");
        else setLocation("/teacher-profile");
    }, 1500);
  };

  return (
    <GlassContainer>
      <header className="w-full p-6 flex justify-between items-center">
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
          <img src={schoolLogo} alt="NCBII Logo" className="w-8 h-8 object-contain rounded-full" />
          <span className="font-display font-semibold text-lg text-white">NCBII</span>
        </div>
        
        <Link href="/">
          <Button variant="ghost" className="glass-button-outline rounded-xl font-medium text-white hover:text-white">
            Back to Login
          </Button>
        </Link>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-lg animate-in zoom-in-95 fade-in duration-500">
          <div className="glass-panel rounded-[2rem] p-8 sm:p-10 shadow-2xl backdrop-blur-2xl bg-black/50">
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold font-display text-white mb-2">Create Account</h2>
              <p className="text-white/60">Register for the NCBII Portal</p>
            </div>

            <form onSubmit={handleSignup} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <Button 
                  type="button"
                  variant="ghost"
                  className={`h-12 rounded-xl text-md font-semibold transition-all ${role === "student" ? "bg-red-600 text-white shadow-lg" : "text-white/60 hover:text-white hover:bg-white/5"}`}
                  onClick={() => setRole("student")}
                >
                  Student
                </Button>
                <Button 
                  type="button"
                  variant="ghost"
                  className={`h-12 rounded-xl text-md font-semibold transition-all ${role === "teacher" ? "bg-red-600 text-white shadow-lg" : "text-white/60 hover:text-white hover:bg-white/5"}`}
                  onClick={() => setRole("teacher")}
                >
                  Teacher
                </Button>
              </div>

              <div className="space-y-2 mt-4 text-left">
                <label className="text-sm font-medium text-white/80 pl-1" htmlFor="name">Full Name</label>
                <Input id="name" type="text" placeholder="John Doe" className="glass-input h-12 rounded-xl px-4" value={name} onChange={(e) => setName(e.target.value)} />
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-white/80 pl-1" htmlFor="email">Email Address</label>
                <Input id="email" type="email" placeholder="email@ncbii.edu" className="glass-input h-12 rounded-xl px-4" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>

              <div className="space-y-2 text-left">
                <label className="text-sm font-medium text-white/80 pl-1" htmlFor="password">Password</label>
                <Input id="password" type="password" placeholder="Create a strong password" className="glass-input h-12 rounded-xl px-4" value={password} onChange={(e) => setPassword(e.target.value)} />
              </div>

              <Button type="submit" className="w-full h-14 text-lg rounded-xl glass-button mt-6 font-semibold tracking-wide">
                Sign Up as {role}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-white/60">
                Already have an account?{" "}
                <Link href="/">
                  <span className="text-white font-bold hover:underline cursor-pointer transition-all">Log in</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </GlassContainer>
  );
}