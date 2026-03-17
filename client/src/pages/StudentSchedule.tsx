import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, CalendarDays } from "lucide-react";
import scheduleImg from "@/assets/images/bsis_1_schedule.jpeg";

export default function StudentSchedule() {
  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/student-dashboard">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Back
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white">Class Schedule</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 md:p-12 max-w-5xl mx-auto w-full">
        <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
          <CardHeader className="border-b border-white/10 bg-white/5 p-6 flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-white">
              <CalendarDays size={24} /> 
              My Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
             <div className="w-full bg-black/40 p-4">
                <img 
                    src={scheduleImg} 
                    alt="Class Schedule" 
                    className="w-full h-auto rounded-xl shadow-2xl border border-white/10"
                />
             </div>
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}