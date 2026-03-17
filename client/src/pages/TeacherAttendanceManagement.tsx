import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Save, Plus, Trash2 } from "lucide-react";

export default function TeacherAttendanceManagement() {
  const { toast } = useToast();
  const [students, setStudents] = useState(() => {
    const allUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    const onlyStudents = allUsers.filter((u: any) => u.role === "student").map((student: any) => {
        const savedProfile = localStorage.getItem(`student_profile_${student.email}`);
        if (savedProfile) {
            return { ...student, ...JSON.parse(savedProfile), attendance: student.attendance || [] };
        }
        return { ...student, attendance: student.attendance || [] };
    });
    
    const savedAttendance = localStorage.getItem("teacher_students_attendance");
    if (savedAttendance) {
        const parsedAttendance = JSON.parse(savedAttendance);
        return onlyStudents.map((s: any) => {
            const savedStudent = parsedAttendance.find((p: any) => p.email === s.email);
            return savedStudent ? { ...s, attendance: savedStudent.attendance } : s;
        });
    }

    return onlyStudents;
  });

  const addAttendanceToStudent = (studentEmail: string) => {
    const updatedStudents = students.map((s: any) => 
      s.email === studentEmail 
        ? { ...s, attendance: [...(s.attendance || []), { id: Math.random(), subject: "", present: "", total: "" }] }
        : s
    );
    setStudents(updatedStudents);
  };

  const updateStudentAttendance = (studentEmail: string, attendanceId: number, field: string, value: string) => {
    const updatedStudents = students.map((s: any) =>
      s.email === studentEmail
        ? { 
            ...s, 
            attendance: (s.attendance || []).map((a: any) => a.id === attendanceId ? { ...a, [field]: value } : a)
          }
        : s
    );
    setStudents(updatedStudents);
  };

  const removeStudentAttendance = (studentEmail: string, attendanceId: number) => {
    const updatedStudents = students.map((s: any) =>
      s.email === studentEmail
        ? { ...s, attendance: (s.attendance || []).filter((a: any) => a.id !== attendanceId) }
        : s
    );
    setStudents(updatedStudents);
  };

  const handleSave = () => {
    localStorage.setItem("teacher_students_attendance", JSON.stringify(students));
    
    // Sync to student specific profiles
    students.forEach((student: any) => {
        localStorage.setItem(`student_attendance_${student.email}`, JSON.stringify(student.attendance || []));
        
        // Update old generic key as fallback for old accounts
        if (students.length > 0 && student.email === students[0].email) {
            localStorage.setItem("student_attendance", JSON.stringify(student.attendance || []));
        }
    });

    toast({ 
      title: "Attendance Saved", 
      description: "All student attendance records have been saved successfully and synced to students." 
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
        <h1 className="text-2xl font-bold text-white">Manage Student Attendance</h1>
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
            {students.map((student: any) => (
              <Card key={student.email} className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
                <CardHeader className="border-b border-white/10 bg-white/5 p-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-white">{student.name || "Unnamed Student"}</CardTitle>
                    <p className="text-white/60 text-sm">ID: {student.idNumber || "No ID"}</p>
                  </div>
                  <Button onClick={() => addAttendanceToStudent(student.email)} className="glass-button px-4 rounded-lg text-sm font-bold">
                    <Plus size={16} className="mr-1" /> Add Record
                  </Button>
                </CardHeader>
                <CardContent className="p-6">
                  {(!student.attendance || student.attendance.length === 0) ? (
                    <p className="text-white/40 italic text-center py-8">No attendance records for this student</p>
                  ) : (
                    <div className="space-y-3">
                      {student.attendance.map((record: any) => (
                        <div key={record.id} className="bg-white/5 rounded-xl p-4 grid grid-cols-12 gap-3 items-end border border-white/10">
                          <Input 
                            value={record.subject}
                            onChange={(e) => updateStudentAttendance(student.email, record.id, 'subject', e.target.value)}
                            placeholder="Subject"
                            className="glass-input h-10 text-sm col-span-5"
                          />
                          <Input 
                            type="number"
                            value={record.present}
                            onChange={(e) => updateStudentAttendance(student.email, record.id, 'present', e.target.value)}
                            placeholder="Present"
                            className="glass-input h-10 text-sm col-span-2"
                          />
                          <div className="col-span-4 flex gap-2">
                            <Input 
                              type="number"
                              value={record.total}
                              onChange={(e) => updateStudentAttendance(student.email, record.id, 'total', e.target.value)}
                              placeholder="Total"
                              className="glass-input h-10 text-sm flex-1"
                            />
                            <Button onClick={() => removeStudentAttendance(student.email, record.id)} variant="ghost" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 p-2 rounded-lg">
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