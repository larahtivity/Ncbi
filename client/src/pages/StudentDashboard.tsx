import { Link } from "wouter";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, User, GraduationCap, Calendar } from "lucide-react";

export default function StudentDashboard() {
  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Logout
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white">Student Dashboard</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 md:p-12 max-w-4xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link href="/student-profile">
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl cursor-pointer hover:shadow-2xl hover:bg-white/15 transition-all h-full">
              <CardContent className="p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                  <User size={32} className="text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">My Profile</h2>
                <p className="text-white/60 text-sm">View and edit your profile information</p>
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