import { Link, useLocation } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import schoolLogo from "@assets/ncbi_logo_1772848499536.png";
import { Eye, EyeOff } from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginRole, setLoginRole] = useState<"student" | "teacher">("student");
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

    // Check "database" (mock-database.json + localStorage for mockup)
    const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    
    // In a real app, this would be a server-side check. 
    // For this mockup, we check both our initial file and the browser storage.
    const user = storedUsers.find((u: any) => u.email === email && u.password === password && u.role === loginRole);

    if (!user) {
      toast({
        title: "Account Not Found or Incorrect Password",
        description: "Please check your email, password, and selected role.",
        variant: "destructive",
      });
      return;
    }
    
    // Save current logged in user
    localStorage.setItem("current_user", JSON.stringify(user));

    if (user.role === "teacher") {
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
        <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
          <img src={schoolLogo} alt="NCBII Logo" className="w-10 h-10 object-contain rounded-full" />
          <span className="font-display font-semibold text-xl text-white">NCBII</span>
        </div>
        
        <div className="flex gap-4">
          <Button 
            variant="ghost" 
            className="text-white/60 hover:text-red-400"
            onClick={() => {
              localStorage.removeItem("ncbii_users");
              localStorage.removeItem("current_user");
              toast({ title: "Data Cleared", description: "All test accounts have been wiped." });
            }}
          >
            Clear Data
          </Button>
          <Link href="/signup">
            <Button className="glass-button rounded-xl font-medium">
              Create Account
            </Button>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex flex-col md:flex-row items-center justify-center p-6 md:p-12 gap-12 lg:gap-24">
        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left max-w-xl animate-in fade-in slide-in-from-left-8 duration-700">
          <div className="glass-panel p-2 rounded-full mb-8 transform hover:scale-105 transition-transform duration-500 shadow-2xl overflow-hidden bg-white/10 border-white/20">
            <img src={schoolLogo} alt="NCBII Big Logo" className="w-48 h-48 md:w-64 md:h-64 object-contain" />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold font-display text-white drop-shadow-lg mb-4 leading-tight">
            NCBII <br/><span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-white">Portal</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 font-medium max-w-md">
            North Coast Bohol Institute, Inc. - Changing Lives, Bridging the Future.
          </p>
        </div>

        <div className="w-full max-w-md animate-in fade-in slide-in-from-right-8 duration-700 delay-150">
          <div className="glass-panel rounded-[2rem] p-8 sm:p-10 shadow-2xl backdrop-blur-2xl bg-black/50">
            <div className="mb-8">
              <h2 className="text-3xl font-bold font-display text-white mb-2">Portal Login</h2>
              <p className="text-white/60">Choose your role and sign in</p>
            </div>

            <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-xl">
                <Button 
                    variant="ghost" 
                    className={`flex-1 rounded-lg transition-all ${loginRole === 'student' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    onClick={() => setLoginRole('student')}
                >
                    Student
                </Button>
                <Button 
                    variant="ghost" 
                    className={`flex-1 rounded-lg transition-all ${loginRole === 'teacher' ? 'bg-red-600 text-white shadow-lg' : 'text-white/60 hover:text-white hover:bg-white/5'}`}
                    onClick={() => setLoginRole('teacher')}
                >
                    Teacher
                </Button>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-white/80 pl-1" htmlFor="email">Email</label>
                <Input id="email" type="email" placeholder="email@ncbii.edu" className="glass-input h-14 rounded-xl text-lg" value={email} onChange={(e) => setEmail(e.target.value)} />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center pl-1 pr-2">
                  <label className="text-sm font-medium text-white/80" htmlFor="password">Password</label>
                  <button 
                    type="button"
                    onClick={() => {
                        if(!email) {
                            toast({ title: "Email required", description: "Please enter your email to reset password", variant: "destructive" });
                            return;
                        }
                        const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
                        const userExists = storedUsers.find((u: any) => u.email === email);
                        if (!userExists) {
                            toast({ title: "Account not found", description: "No account found with this email", variant: "destructive" });
                            return;
                        }
                        toast({ title: "Reset link sent", description: "A password reset link has been sent to your email." });
                    }}
                    className="text-xs text-red-400 hover:text-red-300 font-medium transition-colors"
                  >
                    Forgot Password?
                  </button>
                </div>
                <div className="relative">
                    <Input 
                        id="password" 
                        type={showPassword ? "text" : "password"} 
                        placeholder="••••••••" 
                        className="glass-input h-14 rounded-xl text-lg pr-12" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                    />
                    <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                    >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                </div>
              </div>
              <Button type="submit" className="w-full h-14 text-lg rounded-xl glass-button mt-4 font-semibold tracking-wide capitalize">
                Sign In as {loginRole}
              </Button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-white/60">Don't have an account? <Link href="/signup"><span className="text-white font-bold hover:underline cursor-pointer transition-all">Create account first</span></Link></p>
            </div>
          </div>
        </div>
      </main>
    </GlassContainer>
  );
}