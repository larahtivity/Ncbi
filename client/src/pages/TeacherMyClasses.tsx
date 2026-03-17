import { useState, useEffect } from "react";
import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { ArrowLeft, Search, UserPlus, Filter, User, BookOpen } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function TeacherMyClasses() {
  const { toast } = useToast();
  const [students, setStudents] = useState<any[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<any[]>([]);
  
  // Filters
  const [search, setSearch] = useState("");
  const [filterCollege, setFilterCollege] = useState("");
  const [filterGradeLevel, setFilterGradeLevel] = useState("");
  const [filterCourse, setFilterCourse] = useState("");
  const [filterSemester, setFilterSemester] = useState("");

  // New Student Manual Add Form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStudent, setNewStudent] = useState({
    name: "",
    email: "",
    idNumber: "",
    college: "",
    gradeLevel: "",
    course: "",
    semester: ""
  });

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    // Get all users from mockup DB
    const allUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    
    // Filter out only students
    const onlyStudents = allUsers.filter((u: any) => u.role === "student").map((student: any) => {
        // If they have a saved profile with more details, merge it
        const savedProfile = localStorage.getItem(`student_profile_${student.email}`);
        if (savedProfile) {
            return { ...student, ...JSON.parse(savedProfile) };
        }
        return student;
    });

    setStudents(onlyStudents);
    setFilteredStudents(onlyStudents);
  };

  useEffect(() => {
    // Apply filters whenever search or dropdowns change
    let result = students;

    if (search) {
      result = result.filter(s => 
        s.name?.toLowerCase().includes(search.toLowerCase()) || 
        s.idNumber?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (filterCollege) {
      result = result.filter(s => s.college === filterCollege);
    }
    
    if (filterGradeLevel) {
      result = result.filter(s => s.gradeLevel === filterGradeLevel);
    }
    
    if (filterCourse) {
      result = result.filter(s => s.course === filterCourse);
    }
    
    if (filterSemester) {
      result = result.filter(s => s.semester === filterSemester);
    }

    const hasSearch = !!search;
    const isJHSClass = filterCollege === 'JHS' && filterGradeLevel && filterSemester;
    const isSHSClass = filterCollege === 'SHS' && filterGradeLevel && filterCourse && filterSemester;
    const isCollegeClass = filterCollege === 'College' && filterCourse && filterGradeLevel && filterSemester;
    
    const isValidClassSelected = isJHSClass || isSHSClass || isCollegeClass;

    // Only show students if a complete class is selected or they are actively searching
    if (!hasSearch && !isValidClassSelected) {
        setFilteredStudents([]);
    } else {
        setFilteredStudents(result);
    }
  }, [search, filterCollege, filterGradeLevel, filterCourse, filterSemester, students]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudent.name || !newStudent.idNumber) {
      toast({ title: "Error", description: "Name and ID Number are required.", variant: "destructive" });
      return;
    }

    // Create a mock email if not provided
    const email = newStudent.email || `${newStudent.name.replace(/\s+/g, '').toLowerCase()}@student.ncbii.edu`;
    const password = "password123"; // Default password for manually added students

    const studentUser = {
      name: newStudent.name,
      email: email,
      password: password,
      role: "student",
      idNumber: newStudent.idNumber,
      college: newStudent.college,
      gradeLevel: newStudent.gradeLevel,
      course: newStudent.course,
      semester: newStudent.semester,
      manuallyAdded: true
    };

    // Save to users DB
    const allUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    allUsers.push(studentUser);
    localStorage.setItem("ncbii_users", JSON.stringify(allUsers));

    // Create default profile
    localStorage.setItem(`student_profile_${email}`, JSON.stringify({
        ...studentUser,
        campus: "NCBII Talibon"
    }));

    toast({ title: "Student Added", description: `${newStudent.name} has been added successfully.` });
    
    // Reset form and reload list
    setNewStudent({ name: "", email: "", idNumber: "", college: "", gradeLevel: "", course: "", semester: "" });
    setShowAddForm(false);
    loadStudents();
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/teacher-dashboard">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Dashboard
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2"><BookOpen size={24}/> My Classes</h1>
        <div className="w-10"></div>
      </header>

      <main className="p-6 md:p-12 max-w-6xl mx-auto w-full space-y-8">
        
        {/* Filters Section */}
        <div className="glass-panel p-6 rounded-2xl space-y-4">
            <div className="flex justify-between items-center mb-2">
                <h2 className="text-xl font-bold text-white flex items-center gap-2"><Filter size={18}/> Filter Students</h2>
                <Button 
                    onClick={() => setShowAddForm(!showAddForm)} 
                    className="glass-button gap-2"
                >
                    <UserPlus size={18}/> Add Student Manually
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
                    <Input 
                        placeholder="Search name or ID..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="glass-input pl-10 h-11"
                    />
                </div>

                <select 
                    value={filterCollege}
                    onChange={(e) => { setFilterCollege(e.target.value); setFilterGradeLevel(""); setFilterCourse(""); setFilterSemester(""); }}
                    className="glass-input h-11 px-3 appearance-none bg-black/40 text-white"
                >
                    <option value="" className="text-black">All Education Types</option>
                    <option value="JHS" className="text-black">JHS</option>
                    <option value="SHS" className="text-black">SHS</option>
                    <option value="College" className="text-black">College</option>
                </select>

                <select 
                    value={filterGradeLevel}
                    onChange={(e) => setFilterGradeLevel(e.target.value)}
                    className="glass-input h-11 px-3 appearance-none bg-black/40 text-white"
                    disabled={!filterCollege}
                >
                    <option value="" className="text-black">All Year/Grades</option>
                    {filterCollege === "JHS" && (
                        <>
                            <option value="Grade 7" className="text-black">Grade 7</option>
                            <option value="Grade 8" className="text-black">Grade 8</option>
                            <option value="Grade 9" className="text-black">Grade 9</option>
                            <option value="Grade 10" className="text-black">Grade 10</option>
                        </>
                    )}
                    {filterCollege === "SHS" && (
                        <>
                            <option value="Grade 11" className="text-black">Grade 11</option>
                            <option value="Grade 12" className="text-black">Grade 12</option>
                        </>
                    )}
                    {filterCollege === "College" && (
                        <>
                            <option value="1st Year" className="text-black">1st Year</option>
                            <option value="2nd Year" className="text-black">2nd Year</option>
                            <option value="3rd Year" className="text-black">3rd Year</option>
                            <option value="4th Year" className="text-black">4th Year</option>
                        </>
                    )}
                </select>

                <select 
                    value={filterCourse}
                    onChange={(e) => setFilterCourse(e.target.value)}
                    className="glass-input h-11 px-3 appearance-none bg-black/40 text-white"
                    disabled={!filterCollege || filterCollege === "JHS"}
                >
                    <option value="" className="text-black">All Courses/Strands</option>
                    {filterCollege === "SHS" && (
                        <>
                            <option value="TVL-ICT" className="text-black">TVL-ICT</option>
                            <option value="STEM" className="text-black">STEM</option>
                            <option value="HUMMS" className="text-black">HUMMS</option>
                        </>
                    )}
                    {filterCollege === "College" && (
                        <>
                            <option value="BSIS" className="text-black">BSIS</option>
                            <option value="BTLED-ICT" className="text-black">BTLED-ICT</option>
                            <option value="DIT" className="text-black">DIT</option>
                        </>
                    )}
                </select>

                <select 
                    value={filterSemester}
                    onChange={(e) => setFilterSemester(e.target.value)}
                    className="glass-input h-11 px-3 appearance-none bg-black/40 text-white"
                    disabled={!filterCollege}
                >
                    <option value="" className="text-black">All Semesters/Grading</option>
                    {(filterCollege === "JHS" || filterCollege === "SHS") && (
                        <>
                            <option value="1st" className="text-black">1st Grading</option>
                            <option value="2nd" className="text-black">2nd Grading</option>
                            <option value="3rd" className="text-black">3rd Grading</option>
                            <option value="4th" className="text-black">4th Grading</option>
                        </>
                    )}
                    {filterCollege === "College" && (
                        <>
                            <option value="1st" className="text-black">1st Semester</option>
                            <option value="2nd" className="text-black">2nd Semester</option>
                        </>
                    )}
                </select>
            </div>
            
            {(search || filterCollege || filterGradeLevel || filterCourse || filterSemester) && (
                <div className="flex justify-end">
                    <Button 
                        variant="ghost" 
                        className="text-red-400 hover:text-red-300 text-sm h-8"
                        onClick={() => {
                            setSearch(""); setFilterCollege(""); setFilterGradeLevel(""); setFilterCourse(""); setFilterSemester("");
                        }}
                    >
                        Clear Filters
                    </Button>
                </div>
            )}
        </div>

        {/* Add Student Form */}
        {showAddForm && (
            <Card className="glass-panel border-0 rounded-2xl overflow-hidden shadow-xl animate-in slide-in-from-top-4 fade-in duration-300 border-l-4 border-l-red-500">
                <CardHeader className="bg-black/20 pb-4">
                    <CardTitle className="text-white text-lg">Add Student to Roster</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <form onSubmit={handleAddStudent} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">Full Name *</label>
                                <Input required value={newStudent.name} onChange={e => setNewStudent({...newStudent, name: e.target.value})} placeholder="Student Name" className="glass-input h-10" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">ID Number *</label>
                                <Input required value={newStudent.idNumber} onChange={e => setNewStudent({...newStudent, idNumber: e.target.value})} placeholder="e.g. ID-1234" className="glass-input h-10" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">Education Type</label>
                                <select 
                                    value={newStudent.college} 
                                    onChange={e => setNewStudent({...newStudent, college: e.target.value, gradeLevel: "", course: "", semester: ""})}
                                    className="w-full glass-input h-10 px-3 bg-black/40 text-white"
                                >
                                    <option value="" className="text-black">Select Type</option>
                                    <option value="JHS" className="text-black">JHS</option>
                                    <option value="SHS" className="text-black">SHS</option>
                                    <option value="College" className="text-black">College</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">Grade/Year Level</label>
                                <select 
                                    value={newStudent.gradeLevel} 
                                    onChange={e => setNewStudent({...newStudent, gradeLevel: e.target.value})}
                                    className="w-full glass-input h-10 px-3 bg-black/40 text-white"
                                    disabled={!newStudent.college}
                                >
                                    <option value="" className="text-black">Select Level</option>
                                    {newStudent.college === 'JHS' && (
                                      <>
                                        <option value="Grade 7" className="text-black">Grade 7</option>
                                        <option value="Grade 8" className="text-black">Grade 8</option>
                                        <option value="Grade 9" className="text-black">Grade 9</option>
                                        <option value="Grade 10" className="text-black">Grade 10</option>
                                      </>
                                    )}
                                    {newStudent.college === 'SHS' && (
                                      <>
                                        <option value="Grade 11" className="text-black">Grade 11</option>
                                        <option value="Grade 12" className="text-black">Grade 12</option>
                                      </>
                                    )}
                                    {newStudent.college === 'College' && (
                                      <>
                                        <option value="1st Year" className="text-black">1st Year</option>
                                        <option value="2nd Year" className="text-black">2nd Year</option>
                                        <option value="3rd Year" className="text-black">3rd Year</option>
                                        <option value="4th Year" className="text-black">4th Year</option>
                                      </>
                                    )}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">Course/Strand</label>
                                <select 
                                    value={newStudent.course} 
                                    onChange={e => setNewStudent({...newStudent, course: e.target.value})}
                                    className="w-full glass-input h-10 px-3 bg-black/40 text-white"
                                    disabled={!newStudent.college || newStudent.college === "JHS"}
                                >
                                    <option value="" className="text-black">Select Course/Strand</option>
                                    {newStudent.college === "SHS" && (
                                        <>
                                            <option value="TVL-ICT" className="text-black">TVL-ICT</option>
                                            <option value="STEM" className="text-black">STEM</option>
                                            <option value="HUMMS" className="text-black">HUMMS</option>
                                        </>
                                    )}
                                    {newStudent.college === "College" && (
                                        <>
                                            <option value="BSIS" className="text-black">BSIS</option>
                                            <option value="BTLED-ICT" className="text-black">BTLED-ICT</option>
                                            <option value="DIT" className="text-black">DIT</option>
                                        </>
                                    )}
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-white/60 text-xs">Semester/Grading</label>
                                <select 
                                    value={newStudent.semester} 
                                    onChange={e => setNewStudent({...newStudent, semester: e.target.value})}
                                    className="w-full glass-input h-10 px-3 bg-black/40 text-white"
                                    disabled={!newStudent.college}
                                >
                                    <option value="" className="text-black">Select Period</option>
                                    {(newStudent.college === "JHS" || newStudent.college === "SHS") && (
                                        <>
                                            <option value="1st" className="text-black">1st</option>
                                            <option value="2nd" className="text-black">2nd</option>
                                            <option value="3rd" className="text-black">3rd</option>
                                            <option value="4th" className="text-black">4th</option>
                                        </>
                                    )}
                                    {newStudent.college === "College" && (
                                        <>
                                            <option value="1st" className="text-black">1st Sem</option>
                                            <option value="2nd" className="text-black">2nd Sem</option>
                                        </>
                                    )}
                                </select>
                            </div>
                        </div>
                        <div className="flex justify-end gap-3 mt-4">
                            <Button type="button" variant="ghost" onClick={() => setShowAddForm(false)} className="text-white/60">Cancel</Button>
                            <Button type="submit" className="glass-button">Save Student</Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        )}

        {/* Student List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredStudents.length > 0 ? (
                filteredStudents.map((student, idx) => (
                    <Card key={idx} className="glass-panel border-0 rounded-2xl overflow-hidden hover:bg-white/5 transition-colors">
                        <CardContent className="p-5 flex items-start gap-4">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-white/10 shrink-0">
                                {student.photo ? (
                                    <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                                ) : (
                                    <User className="m-3 text-white/50" size={24} />
                                )}
                            </div>
                            <div className="overflow-hidden">
                                <h3 className="font-bold text-white truncate">{student.name}</h3>
                                <p className="text-xs text-white/60 font-mono mb-2">{student.idNumber}</p>
                                
                                <div className="space-y-1">
                                    {student.college && <p className="text-xs text-white/80"><span className="text-white/40">Type:</span> {student.college}</p>}
                                    {student.gradeLevel && <p className="text-xs text-white/80"><span className="text-white/40">Level:</span> {student.gradeLevel}</p>}
                                    {student.course && <p className="text-xs text-white/80"><span className="text-white/40">Course:</span> {student.course}</p>}
                                    {student.semester && <p className="text-xs text-white/80"><span className="text-white/40">Period:</span> {student.semester}</p>}
                                </div>
                                
                                <div className="mt-4 flex gap-2">
                                    <Link href="/teacher-grade-management">
                                        <Button size="sm" variant="ghost" className="h-7 text-xs bg-white/5 hover:bg-white/10 text-white">Grades</Button>
                                    </Link>
                                    <Link href="/teacher-attendance-management">
                                        <Button size="sm" variant="ghost" className="h-7 text-xs bg-white/5 hover:bg-white/10 text-white">Attendance</Button>
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))
            ) : (!search && !(
                (filterCollege === 'JHS' && filterGradeLevel && filterSemester) ||
                (filterCollege === 'SHS' && filterGradeLevel && filterCourse && filterSemester) ||
                (filterCollege === 'College' && filterGradeLevel && filterCourse && filterSemester)
            )) ? (
                <div className="col-span-full py-12 text-center text-white/50 bg-black/20 rounded-2xl border border-white/5 border-dashed">
                    <BookOpen size={48} className="mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">Select a complete class to view students</p>
                    <p className="text-sm">Choose Education Type, Year/Grade, Course/Strand, and Semester to load the roster.</p>
                </div>
            ) : (
                <div className="col-span-full py-12 text-center text-white/50 bg-black/20 rounded-2xl border border-white/5 border-dashed">
                    <User size={48} className="mx-auto mb-4 opacity-20" />
                    <p className="text-lg font-medium">No students found matching your filters.</p>
                    <p className="text-sm">Try adjusting your search or add a new student manually.</p>
                </div>
            )}
        </div>

      </main>
    </GlassContainer>
  );
}