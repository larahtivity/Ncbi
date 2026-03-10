import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Link } from "wouter";
import { ArrowLeft, User, GraduationCap, CalendarCheck } from "lucide-react";

export default function StudentDashboard() {
  const grades = [];

  const attendance = [];

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center">
        <Link href="/"><Button variant="ghost" className="glass-button-outline gap-2"><ArrowLeft size={16}/> Back to Login</Button></Link>
        <div className="glass-panel px-4 py-2 rounded-xl flex items-center gap-2"><User size={18}/><span className="font-semibold">Student Portal</span></div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 border-b border-white/20 pb-6">
          <div>
            <h1 className="text-4xl font-bold font-display">Student Record</h1>
            <p className="text-foreground/60">NCBII Academic Overview for 2025-2026</p>
          </div>
          <div className="flex gap-4">
            <div className="glass-panel p-4 rounded-2xl text-center min-w-[120px]"><p className="text-xs text-foreground/60 uppercase font-bold mb-1">GPA</p><p className="text-2xl font-bold text-primary">0.0</p></div>
            <div className="glass-panel p-4 rounded-2xl text-center min-w-[120px]"><p className="text-xs text-foreground/60 uppercase font-bold mb-1">Attendance</p><p className="text-2xl font-bold text-green-600">0%</p></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-white/10 bg-white/5"><CardTitle className="flex items-center gap-2"><GraduationCap className="text-primary"/> Recent Grades</CardTitle></CardHeader>
            <CardContent className="p-8 text-center">
              {grades.length === 0 ? (
                <p className="text-white/40 italic">No grades recorded yet.</p>
              ) : (
                <Table>
                  <TableHeader><TableRow className="border-white/10"><TableHead>Subject</TableHead><TableHead className="text-right">Grade</TableHead><TableHead className="text-right">Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {grades.map((g, i) => (
                      <TableRow key={i} className="border-white/10 hover:bg-white/5 transition-colors">
                        <TableCell className="font-medium">{g.subject}</TableCell>
                        <TableCell className="text-right font-bold text-primary">{g.grade}</TableCell>
                        <TableCell className="text-right"><span className="px-2 py-1 rounded-full bg-green-500/20 text-green-700 text-xs font-bold uppercase">{g.status}</span></TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>

          <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
            <CardHeader className="border-b border-white/10 bg-white/5"><CardTitle className="flex items-center gap-2"><CalendarCheck className="text-primary"/> Attendance Log</CardTitle></CardHeader>
            <CardContent className="p-8 text-center">
              {attendance.length === 0 ? (
                <p className="text-white/40 italic">No attendance records found.</p>
              ) : (
                <Table>
                  <TableHeader><TableRow className="border-white/10"><TableHead>Date</TableHead><TableHead className="text-right">Status</TableHead></TableRow></TableHeader>
                  <TableBody>
                    {attendance.map((a, i) => (
                      <TableRow key={i} className="border-white/10 hover:bg-white/5 transition-colors">
                        <TableCell className="font-medium">{a.date}</TableCell>
                        <TableCell className="text-right">
                          <span className={`px-2 py-1 rounded-full text-xs font-bold uppercase ${a.status === 'Present' ? 'bg-green-500/20 text-green-700' : 'bg-red-500/20 text-red-700'}`}>
                            {a.status}
                          </span>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </GlassContainer>
  );
}