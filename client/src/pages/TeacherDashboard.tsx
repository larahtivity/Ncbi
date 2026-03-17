import { Link } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, User, GraduationCap, Calendar, Users, BookOpen } from "lucide-react";
import { useState } from "react";
import { LogoutModal } from "@/components/LogoutModal";

export default function TeacherDashboard() {
  const [showLogout, setShowLogout] = useState(false);
  const [profile] = useState(() => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const savedProfile = localStorage.getItem(`teacher_profile_${currentUser.email}`);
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
                    <span className="text-white/60 text-xs">Instructor</span>
                </div>
            </div>
        </div>
        <h1 className="text-2xl font-bold text-white hidden md:block">Faculty Dashboard</h1>
        <div className="w-10 md:hidden"></div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8">
        {/* Teacher Quick Info Banner */}
        <div className="glass-panel p-6 rounded-2xl flex flex-col md:flex-row gap-6 items-center md:items-start justify-between border-l-4 border-l-red-500">
            <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full overflow-hidden bg-white/10 border-4 border-white/20 shadow-xl shrink-0">
                    {profile.photo ? <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" /> : <User size={48} className="m-6 text-white/50" />}
                </div>
                <div>
                    <h2 className="text-3xl font-bold text-white mb-1">{profile.name}</h2>
                    <p className="text-white/80 font-medium mb-2">{profile.department || "No Department Set"}</p>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white font-medium border border-white/10">Employee ID: {profile.employeeId || profile.idNumber || "Not Set"}</span>
                        {profile.department === "College" && profile.course && (
                          <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white font-medium border border-white/10">Course: {profile.course}</span>
                        )}
                        <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-white font-medium border border-white/10">Subject: {profile.subject || profile.specialization || "Not Set"}</span>
                    </div>
                </div>
            </div>
            <Link href="/teacher-profile">
                <Button className="glass-button whitespace-nowrap">Edit Profile</Button>
            </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/teacher-my-classes">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full transform hover:-translate-y-1">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
                  <BookOpen size={32} className="text-red-400" />
                </div>
                <h2 className="text-xl font-bold text-white">My Classes</h2>
                <p className="text-white/60 text-sm">View students by course, semester, and subject</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/teacher-grade-management">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full transform hover:-translate-y-1">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <GraduationCap size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Manage Grades</h2>
                <p className="text-white/60 text-sm">Edit student grades</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/teacher-attendance-management">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full transform hover:-translate-y-1">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center border border-white/20">
                  <Calendar size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Manage Attendance</h2>
                <p className="text-white/60 text-sm">Edit student attendance records</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </main>
    </GlassContainer>
  );
}