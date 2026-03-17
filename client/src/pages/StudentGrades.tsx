import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowLeft, GraduationCap } from "lucide-react";

export default function StudentGrades() {
  const [grades] = useState(() => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const saved = localStorage.getItem(`student_grades_${currentUser.email}`);
    if (saved) return JSON.parse(saved);
    // Fallback for older mockups
    const oldSaved = localStorage.getItem("student_grades");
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
        <h1 className="text-2xl font-bold text-white">My Grades</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 md:p-12 max-w-4xl mx-auto w-full">
        <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
          <CardHeader className="border-b border-white/10 bg-white/5 p-6">
            <CardTitle className="flex items-center gap-2 text-white"><GraduationCap size={24} /> Grades</CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {grades.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-white/40 text-lg">No grades recorded yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {grades.map((g: any) => (
                  <div key={g.id} className="bg-white/5 rounded-2xl p-6 border border-white/10">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-white font-bold text-lg">{g.subject}</h3>
                        <p className="text-white/60 text-sm">Code: {g.code}</p>
                        {g.semester && <p className="text-white/60 text-sm">Semester: {g.semester}</p>}
                      </div>
                      <div className="text-right">
                        <p className="text-4xl font-bold text-red-400">{g.grade}</p>
                        <p className="text-white/60 text-sm">Final Grade</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}