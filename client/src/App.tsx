import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Signup from "@/pages/Signup";
import StudentDashboard from "@/pages/StudentDashboard";
import StudentProfile from "@/pages/StudentProfile";
import StudentGrades from "@/pages/StudentGrades";
import StudentAttendance from "@/pages/StudentAttendance";
import StudentSchedule from "@/pages/StudentSchedule";
import TeacherDashboard from "@/pages/TeacherDashboard";
import TeacherProfile from "@/pages/TeacherProfile";
import TeacherGradeManagement from "@/pages/TeacherGradeManagement";
import TeacherAttendanceManagement from "@/pages/TeacherAttendanceManagement";
import TeacherMyClasses from "@/pages/TeacherMyClasses";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/signup" component={Signup}/>
      <Route path="/student-dashboard" component={StudentDashboard}/>
      <Route path="/student-profile" component={StudentProfile}/>
      <Route path="/student-grades" component={StudentGrades}/>
      <Route path="/student-attendance" component={StudentAttendance}/>
      <Route path="/student-schedule" component={StudentSchedule}/>
      <Route path="/teacher-dashboard" component={TeacherDashboard}/>
      <Route path="/teacher-profile" component={TeacherProfile}/>
      <Route path="/teacher-grade-management" component={TeacherGradeManagement}/>
      <Route path="/teacher-attendance-management" component={TeacherAttendanceManagement}/>
      <Route path="/teacher-my-classes" component={TeacherMyClasses}/>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;