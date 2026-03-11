import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Users, Save, ShieldCheck, Plus, Trash2 } from "lucide-react";

export default function TeacherDashboard() {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("students");
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("teacher_students");
    return saved ? JSON.parse(saved) : [];
  });

  const addStudent = () => {
    const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    const updatedStudents = [...students, { id: newId, name: "", idNumber: "", grades: [], attendance: [] }];
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const updateStudent = (id: number, field: string, value: string) => {
    const updatedStudents = students.map(s => s.id === id ? { ...s, [field]: value } : s);
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const addGradeToStudent = (studentId: number) => {
    const updatedStudents = students.map(s => 
      s.id === studentId 
        ? { ...s, grades: [...s.grades, { id: Math.random(), subject: "", code: "", grade: "" }] }
        : s
    );
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const updateStudentGrade = (studentId: number, gradeId: number, field: string, value: string) => {
    const updatedStudents = students.map(s =>
      s.id === studentId
        ? { 
            ...s, 
            grades: s.grades.map(g => g.id === gradeId ? { ...g, [field]: value } : g)
          }
        : s
    );
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const removeStudentGrade = (studentId: number, gradeId: number) => {
    const updatedStudents = students.map(s =>
      s.id === studentId
        ? { ...s, grades: s.grades.filter(g => g.id !== gradeId) }
        : s
    );
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const removeStudent = (id: number) => {
    const updatedStudents = students.filter(s => s.id !== id);
    setStudents(updatedStudents);
    localStorage.setItem("teacher_students", JSON.stringify(updatedStudents));
  };

  const handleSave = () => {
    toast({ 
      title: "Records Saved", 
      description: "All student information has been saved successfully." 
    });
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Logout
          </Button>
        </Link>
        <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2">
          <ShieldCheck size={18} className="text-red-400" />
          <span className="font-semibold text-white">Faculty Dashboard</span>
        </div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8">
        {/* Header with Actions */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-bold text-white">Manage Students</h1>
            <p className="text-white/60">Class Records - NCBII Faculty Portal</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={addStudent} className="glass-button gap-2 px-6 rounded-lg font-bold">
              <Plus size={18} /> Add Student
            </Button>
            <Button onClick={handleSave} className="bg-green-600/80 hover:bg-green-500/90 gap-2 px-6 rounded-lg font-bold text-white border border-white/20 shadow-lg">
              <Save size={18} /> Save All
            </Button>
          </div>
        </div>

        {/* Students List */}
        {students.length === 0 ? (
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardContent className="p-20 text-center">
              <p className="text-white/40 mb-6 text-lg">No students added yet</p>
              <Button onClick={addStudent} className="glass-button px-8">
                Add Your First Student
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {students.map(student => (
              <Card key={student.id} className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
                <CardContent className="p-6 space-y-6">
                  {/* Student Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-6 border-b border-white/10">
                    <div>
                      <label className="text-white/60 text-sm block mb-2">Full Name</label>
                      <Input 
                        value={student.name}
                        onChange={(e) => updateStudent(student.id, 'name', e.target.value)}
                        placeholder="Student name"
                        className="glass-input h-12 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm block mb-2">ID Number</label>
                      <Input 
                        value={student.idNumber}
                        onChange={(e) => updateStudent(student.id, 'idNumber', e.target.value)}
                        placeholder="Student ID"
                        className="glass-input h-12 rounded-lg"
                      />
                    </div>
                  </div>

                  {/* Grades Section */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-white">Grades</h3>
                      <Button onClick={() => addGradeToStudent(student.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 rounded-lg text-sm">
                        + Add Grade
                      </Button>
                    </div>

                    {student.grades.length === 0 ? (
                      <p className="text-white/30 text-sm italic">No grades added for this student</p>
                    ) : (
                      <div className="space-y-3">
                        {student.grades.map(grade => (
                          <div key={grade.id} className="bg-white/5 rounded-xl p-4 grid grid-cols-3 gap-3 items-end border border-white/10">
                            <Input 
                              value={grade.subject}
                              onChange={(e) => updateStudentGrade(student.id, grade.id, 'subject', e.target.value)}
                              placeholder="Subject"
                              className="glass-input h-10 text-sm"
                            />
                            <Input 
                              value={grade.code}
                              onChange={(e) => updateStudentGrade(student.id, grade.id, 'code', e.target.value)}
                              placeholder="Code"
                              className="glass-input h-10 text-sm"
                            />
                            <div className="flex gap-2">
                              <Input 
                                value={grade.grade}
                                onChange={(e) => updateStudentGrade(student.id, grade.id, 'grade', e.target.value)}
                                placeholder="Grade"
                                className="glass-input h-10 text-sm flex-1"
                              />
                              <Button onClick={() => removeStudentGrade(student.id, grade.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg">
                                <Trash2 size={16} />
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Remove Student */}
                  <div className="pt-4 border-t border-white/10">
                    <Button onClick={() => removeStudent(student.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 w-full rounded-lg font-bold">
                      <Trash2 size={16} className="mr-2" /> Remove Student
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </GlassContainer>
  );
}