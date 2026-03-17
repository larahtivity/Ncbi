import { Link } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, User, GraduationCap, Calendar } from "lucide-react";
import { useState } from "react";
import { LogoutModal } from "@/components/LogoutModal";

export default function StudentDashboard() {
  const [showLogout, setShowLogout] = useState(false);
  const [profile] = useState(() => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const savedProfile = localStorage.getItem(`student_profile_${currentUser.email}`);
    return savedProfile ? JSON.parse(savedProfile) : currentUser;
  });

  return (
    <GlassContainer>
      <LogoutModal isOpen={showLogout} onClose={() => setShowLogout(false)} />
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <div className="flex items-center gap-4">
            <Button onClick={() => setShowLogout(true)} variant="ghost" className="glass-button-outline gap-2 rounded-lg">
                <ArrowLeft size={18} /> Logout
            </Button>
            <div className="flex items-center gap-3 glass-panel px-4 py-2 rounded-full hidden sm:flex">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-white/20">
                    {profile.photo ? <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" /> : <User size={20} className="m-1.5 text-white/70" />}
                </div>
                <div className="flex flex-col text-left leading-tight">
                    <span className="text-white font-bold text-sm">{profile.name}</span>
                    <span className="text-white/60 text-xs">{profile.idNumber}</span>
                </div>
            </div>
        </div>
        
        <h1 className="text-2xl font-bold text-white hidden md:block">Student Dashboard</h1>
        <div className="w-10 md:hidden"></div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8">
        {/* Student Quick Info Banner */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center md:items-start justify-between">
            <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-white/10 border-4 border-white/20 shadow-xl shrink-0">
                    {profile.photo ? <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" /> : <User size={48} className="m-6 text-white/50" />}
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1">{profile.name}</h2>
                    <p className="text-white/80 font-medium mb-2">{profile.idNumber || "No ID Set"}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white font-medium border border-white/10">Campus: {profile.campus || "NCBII Talibon"}</span>
                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white font-medium border border-white/10">
                            {[profile.college, profile.course, profile.gradeLevel, profile.semester].filter(Boolean).join(" • ") || "Class details not set"}
                        </span>
                    </div>
                </div>
            </div>
            <Link href="/student-profile">
                <Button className="glass-button whitespace-nowrap">Edit Profile</Button>
            </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/student-schedule">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                  <Calendar size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Class Schedule</h2>
                <p className="text-white/60 text-sm">View your class schedule</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/student-grades">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                  <GraduationCap size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">My Grades</h2>
                <p className="text-white/60 text-sm">View your academic grades</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/student-attendance">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                  <Calendar size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Attendance</h2>
                <p className="text-white/60 text-sm">Track your attendance records</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </GlassContainer>
  );
}