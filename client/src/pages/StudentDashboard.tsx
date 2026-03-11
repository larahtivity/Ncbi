import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { ArrowLeft, User, GraduationCap, Calendar, BookOpen } from "lucide-react";

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("grades");
  const [grades, setGrades] = useState(() => {
    const saved = localStorage.getItem("student_grades");
    return saved ? JSON.parse(saved) : [];
  });
  const [attendance, setAttendance] = useState(() => {
    const saved = localStorage.getItem("student_attendance");
    return saved ? JSON.parse(saved) : [];
  });

  const addGrade = () => {
    const newId = grades.length > 0 ? Math.max(...grades.map(g => g.id)) + 1 : 1;
    const updatedGrades = [...grades, { id: newId, subject: "", code: "", grade: "", semester: "" }];
    setGrades(updatedGrades);
    localStorage.setItem("student_grades", JSON.stringify(updatedGrades));
  };

  const addAttendance = () => {
    const newId = attendance.length > 0 ? Math.max(...attendance.map(a => a.id)) + 1 : 1;
    const updatedAttendance = [...attendance, { id: newId, subject: "", present: "", total: "", percentage: "" }];
    setAttendance(updatedAttendance);
    localStorage.setItem("student_attendance", JSON.stringify(updatedAttendance));
  };

  const updateGrade = (id: number, field: string, value: string) => {
    const updatedGrades = grades.map(g => g.id === id ? { ...g, [field]: value } : g);
    setGrades(updatedGrades);
    localStorage.setItem("student_grades", JSON.stringify(updatedGrades));
  };

  const updateAttendance = (id: number, field: string, value: string) => {
    const updatedAttendance = attendance.map(a => a.id === id ? { ...a, [field]: value } : a);
    setAttendance(updatedAttendance);
    localStorage.setItem("student_attendance", JSON.stringify(updatedAttendance));
  };

  const removeGrade = (id: number) => {
    const updatedGrades = grades.filter(g => g.id !== id);
    setGrades(updatedGrades);
    localStorage.setItem("student_grades", JSON.stringify(updatedGrades));
  };

  const removeAttendance = (id: number) => {
    const updatedAttendance = attendance.filter(a => a.id !== id);
    setAttendance(updatedAttendance);
    localStorage.setItem("student_attendance", JSON.stringify(updatedAttendance));
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Back
          </Button>
        </Link>
        <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2">
          <User size={18} />
          <span className="font-semibold text-white">Student Portal</span>
        </div>
      </header>

      <main className="p-6 md:p-12 max-w-4xl mx-auto w-full space-y-8">
        {/* Profile Section */}
        <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
          <CardContent className="p-8 text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-white/10 backdrop-blur-sm mx-auto flex items-center justify-center border-2 border-white/20">
              <User size={48} className="text-white/40" />
            </div>
            
            <h2 className="text-2xl font-bold text-white">Student Profile</h2>

            <div className="grid grid-cols-2 gap-4 text-left">
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">Campus</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">College</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">Course</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">Learning Modality</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">Curriculum</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
              <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                <p className="text-white/60 text-sm mb-2">Semester</p>
                <p className="text-white font-semibold text-sm">Not Set</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tabs */}
        <div className="flex gap-2 bg-white/5 p-2 rounded-2xl border border-white/10 overflow-x-auto">
          <button
            onClick={() => setActiveTab("grades")}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === "grades"
                ? "bg-red-600 text-white shadow-lg"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <GraduationCap size={16} className="inline mr-2" /> Grades
          </button>
          <button
            onClick={() => setActiveTab("attendance")}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === "attendance"
                ? "bg-red-600 text-white shadow-lg"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <Calendar size={16} className="inline mr-2" /> Attendance
          </button>
          <button
            onClick={() => setActiveTab("subjects")}
            className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
              activeTab === "subjects"
                ? "bg-red-600 text-white shadow-lg"
                : "text-white/60 hover:text-white hover:bg-white/5"
            }`}
          >
            <BookOpen size={16} className="inline mr-2" /> Subjects
          </button>
        </div>

        {/* Grades Tab */}
        {activeTab === "grades" && (
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-white/10 bg-white/5 flex flex-row items-center justify-between p-6">
              <CardTitle className="text-white">Grades</CardTitle>
              <Button onClick={addGrade} className="glass-button px-4 rounded-lg text-sm font-bold">
                + Add Grade
              </Button>
            </CardHeader>
            <CardContent className="p-6">
              {grades.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-white/40 mb-4">No grades recorded yet</p>
                  <Button onClick={addGrade} className="glass-button px-6">
                    Add Your First Grade
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {grades.map(g => (
                    <div key={g.id} className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Subject</label>
                          <Input value={g.subject} onChange={(e) => updateGrade(g.id, 'subject', e.target.value)} placeholder="Subject name" className="glass-input h-10" />
                        </div>
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Code</label>
                          <Input value={g.code} onChange={(e) => updateGrade(g.id, 'code', e.target.value)} placeholder="Subject code" className="glass-input h-10" />
                        </div>
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Semester</label>
                          <Input value={g.semester} onChange={(e) => updateGrade(g.id, 'semester', e.target.value)} placeholder="Semester" className="glass-input h-10" />
                        </div>
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Final Grade</label>
                          <Input value={g.grade} onChange={(e) => updateGrade(g.id, 'grade', e.target.value)} placeholder="Grade" className="glass-input h-10" />
                        </div>
                      </div>
                      <Button onClick={() => removeGrade(g.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 w-full rounded-lg">
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Attendance Tab */}
        {activeTab === "attendance" && (
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-white/10 bg-white/5 flex flex-row items-center justify-between p-6">
              <CardTitle className="text-white">Attendance</CardTitle>
              <Button onClick={addAttendance} className="glass-button px-4 rounded-lg text-sm font-bold">
                + Add Record
              </Button>
            </CardHeader>
            <CardContent className="p-6">
              {attendance.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-white/40 mb-4">No attendance records yet</p>
                  <Button onClick={addAttendance} className="glass-button px-6">
                    Add Attendance Record
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {attendance.map(a => (
                    <div key={a.id} className="bg-white/5 rounded-2xl p-6 border border-white/10 space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="col-span-2">
                          <label className="text-white/60 text-sm block mb-2">Subject</label>
                          <Input value={a.subject} onChange={(e) => updateAttendance(a.id, 'subject', e.target.value)} placeholder="Subject name" className="glass-input h-10" />
                        </div>
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Present</label>
                          <Input type="number" value={a.present} onChange={(e) => updateAttendance(a.id, 'present', e.target.value)} placeholder="0" className="glass-input h-10" />
                        </div>
                        <div>
                          <label className="text-white/60 text-sm block mb-2">Total</label>
                          <Input type="number" value={a.total} onChange={(e) => updateAttendance(a.id, 'total', e.target.value)} placeholder="0" className="glass-input h-10" />
                        </div>
                      </div>
                      <Button onClick={() => removeAttendance(a.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 w-full rounded-lg">
                        Remove
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Subjects Tab */}
        {activeTab === "subjects" && (
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-white/10 bg-white/5 p-6">
              <CardTitle className="text-white">Subjects</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="text-center py-12">
                <p className="text-white/40">No subjects enrolled yet</p>
              </div>
            </CardContent>
          </Card>
        )}
      </main>
    </GlassContainer>
  );
}