import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Users, Save, Plus, Trash2 } from "lucide-react";

export default function TeacherGradeManagement() {
  const { toast } = useToast();
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("teacher_students");
    return saved ? JSON.parse(saved) : [];
  });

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

  const handleSave = () => {
    localStorage.setItem("teacher_students", JSON.stringify(students));
    toast({ 
      title: "Grades Saved", 
      description: "All student grades have been saved successfully." 
    });
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/teacher-dashboard">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Back
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white">Manage Student Grades</h1>
        <Button onClick={handleSave} className="bg-green-600/80 hover:bg-green-500/90 gap-2 rounded-lg font-bold text-white border border-white/20 shadow-lg">
          <Save size={18} /> Save All
        </Button>
      </header>

      <main className="p-6 md:p-12 max-w-5xl mx-auto w-full space-y-6">
        {students.length === 0 ? (
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardContent className="p-20 text-center">
              <p className="text-white/40 mb-6 text-lg">No students added yet</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {students.map(student => (
              <Card key={student.id} className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
                <CardHeader className="border-b border-white/10 bg-white/5 p-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-white">{student.name || "Unnamed Student"}</CardTitle>
                    <p className="text-white/60 text-sm">ID: {student.idNumber || "No ID"}</p>
                  </div>
                  <Button onClick={() => addGradeToStudent(student.id)} className="glass-button px-4 rounded-lg text-sm font-bold">
                    <Plus size={16} className="mr-1" /> Add Grade
                  </Button>
                </CardHeader>
                <CardContent className="p-6">
                  {student.grades.length === 0 ? (
                    <p className="text-white/40 italic text-center py-8">No grades added for this student</p>
                  ) : (
                    <div className="space-y-3">
                      {student.grades.map(grade => (
                        <div key={grade.id} className="bg-white/5 rounded-xl p-4 grid grid-cols-12 gap-3 items-end border border-white/10">
                          <Input 
                            value={grade.subject}
                            onChange={(e) => updateStudentGrade(student.id, grade.id, 'subject', e.target.value)}
                            placeholder="Subject"
                            className="glass-input h-10 text-sm col-span-4"
                          />
                          <Input 
                            value={grade.code}
                            onChange={(e) => updateStudentGrade(student.id, grade.id, 'code', e.target.value)}
                            placeholder="Code"
                            className="glass-input h-10 text-sm col-span-3"
                          />
                          <div className="col-span-4 flex gap-2">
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
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </GlassContainer>
  );
}