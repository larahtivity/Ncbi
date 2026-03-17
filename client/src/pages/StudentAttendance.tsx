import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowLeft, Calendar } from "lucide-react";

export default function StudentAttendance() {
  const [attendance] = useState(() => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const saved = localStorage.getItem(`student_attendance_${currentUser.email}`);
    if (saved) return JSON.parse(saved);
    // Fallback
    const oldSaved = localStorage.getItem("student_attendance");
    return oldSaved ? JSON.parse(oldSaved) : [];
  });

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/student-dashboard">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Back
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white">My Attendance</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 md:p-12 max-w-4xl mx-auto w-full">
        <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
          <CardHeader className="border-b border-white/10 bg-white/5 p-6">
            <CardTitle className="flex items-center gap-2 text-white"><Calendar size={24} /> Attendance Records</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {attendance.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-white/40 text-lg">No attendance records found</p>
              </div>
            ) : (
              <div className="space-y-4">
                {attendance.map((a: any) => {
                  const percentage = a.total ? Math.round((parseInt(a.present) / parseInt(a.total)) * 100) : 0;
                  return (
                    <div key={a.id} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-white font-bold text-lg">{a.subject}</h3>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold text-green-400">{percentage}%</p>
                          <p className="text-white/60 text-sm">Attendance Rate</p>
                        </div>
                      </div>
                      <div className="flex gap-4 text-sm">
                        <div className="flex-1 bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-white/60">Present</p>
                          <p className="text-white font-bold text-lg">{a.present}</p>
                        </div>
                        <div className="flex-1 bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-white/60">Total</p>
                          <p className="text-white font-bold text-lg">{a.total}</p>
                        </div>
                        <div className="flex-1 bg-white/5 rounded-lg p-3 text-center">
                          <p className="text-white/60">Absent</p>
                          <p className="text-white font-bold text-lg">{parseInt(a.total) - parseInt(a.present)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}