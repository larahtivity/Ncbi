import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, Users, Save, ShieldCheck } from "lucide-react";

export default function TeacherDashboard() {
  const { toast } = useToast();
  const [students, setStudents] = useState([
    { id: 1, name: "Alice Johnson", grade: "94", attendance: "98" },
    { id: 2, name: "Bob Smith", grade: "82", attendance: "85" },
    { id: 3, name: "Charlie Davis", grade: "88", attendance: "92" },
    { id: 4, name: "Diana Prince", grade: "95", attendance: "100" },
  ]);

  const updateStudent = (id: number, field: string, value: string) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSave = () => {
    toast({ title: "Records Updated", description: "All student grades and attendance have been saved successfully." });
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center">
        <Link href="/"><Button variant="ghost" className="glass-button-outline gap-2"><ArrowLeft size={16}/> Logout</Button></Link>
        <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2"><ShieldCheck size={18} className="text-primary"/><span className="font-semibold text-primary">Faculty Dashboard</span></div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/20 pb-6">
          <div>
            <h1 className="text-4xl font-bold font-display">Manage Students</h1>
            <p className="text-foreground/60">Class Record: Grade 12 - Section A (NCBII)</p>
          </div>
          <Button onClick={handleSave} className="glass-button gap-2 px-8 h-12 rounded-xl font-bold shadow-lg"><Save size={18}/> Save All Changes</Button>
        </div>

        <Card className="glass-panel border-0 rounded-[2rem] overflow-hidden shadow-2xl">
          <CardHeader className="border-b border-white/10 bg-white/5 flex flex-row items-center justify-between p-8">
            <CardTitle className="flex items-center gap-3 text-2xl font-bold"><Users className="text-primary"/> Student Masterlist</CardTitle>
            <span className="text-xs font-bold uppercase tracking-widest text-foreground/40">Authorized Access Only</span>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="w-[300px] h-14 px-8 font-bold">Student Name</TableHead>
                  <TableHead className="text-center font-bold">Grade (%)</TableHead>
                  <TableHead className="text-center font-bold">Attendance (%)</TableHead>
                  <TableHead className="text-right px-8 font-bold">Quick Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {students.map((s) => (
                  <TableRow key={s.id} className="border-white/10 hover:bg-white/5 transition-all h-20">
                    <TableCell className="px-8 font-semibold text-lg">{s.name}</TableCell>
                    <TableCell className="text-center">
                      <Input 
                        type="number" 
                        value={s.grade} 
                        onChange={(e) => updateStudent(s.id, 'grade', e.target.value)}
                        className="glass-input w-24 mx-auto text-center font-bold text-primary h-10 rounded-lg text-lg"
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      <Input 
                        type="number" 
                        value={s.attendance} 
                        onChange={(e) => updateStudent(s.id, 'attendance', e.target.value)}
                        className="glass-input w-24 mx-auto text-center font-bold text-green-600 h-10 rounded-lg text-lg"
                      />
                    </TableCell>
                    <TableCell className="text-right px-8">
                      <Button variant="ghost" size="sm" className="glass-button-outline rounded-lg hover:bg-white/20">History</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}