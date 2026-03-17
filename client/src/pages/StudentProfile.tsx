import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, User, Upload, Save, Lock, Eye, EyeOff } from "lucide-react";

export default function StudentProfile() {
  const { toast } = useToast();
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [currentPasswordInput, setCurrentPasswordInput] = useState("");
  const [newPasswordInput, setNewPasswordInput] = useState("");

  const [profile, setProfile] = useState(() => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const saved = localStorage.getItem(`student_profile_${currentUser.email}`);
    
    return saved ? JSON.parse(saved) : {
      name: currentUser.name || "",
      email: currentUser.email || "",
      idNumber: currentUser.idNumber || "",
      campus: "NCBII Talibon",
      college: "",
      gradeLevel: "",
      course: "",
      learningModality: "",
      curriculum: "",
      semester: "",
      photo: null
    };
  });

  const handleChangePassword = () => {
      const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
      if (currentPasswordInput !== currentUser.password) {
          toast({ title: "Error", description: "Current password is incorrect.", variant: "destructive" });
          return;
      }
      if (!newPasswordInput) {
          toast({ title: "Error", description: "New password cannot be empty.", variant: "destructive" });
          return;
      }
      
      const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
      const updatedUsers = storedUsers.map((u: any) => u.email === currentUser.email ? { ...u, password: newPasswordInput } : u);
      localStorage.setItem("ncbii_users", JSON.stringify(updatedUsers));
      
      currentUser.password = newPasswordInput;
      localStorage.setItem("current_user", JSON.stringify(currentUser));
      
      toast({ title: "Success", description: "Password changed successfully." });
      setCurrentPasswordInput("");
      setNewPasswordInput("");
  };

  const updateProfile = (field: string, value: string) => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const updated = { ...profile, [field]: value };
    setProfile(updated);
    localStorage.setItem(`student_profile_${currentUser.email}`, JSON.stringify(updated));

    // Update in users array so teachers can see it
    const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    const updatedUsers = storedUsers.map((u: any) => u.email === currentUser.email ? { ...u, profile: updated } : u);
    localStorage.setItem("ncbii_users", JSON.stringify(updatedUsers));
  };

  const updateMultipleFields = (updates: any) => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    const updated = { ...profile, ...updates };
    setProfile(updated);
    localStorage.setItem(`student_profile_${currentUser.email}`, JSON.stringify(updated));

    const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    const updatedUsers = storedUsers.map((u: any) => u.email === currentUser.email ? { ...u, profile: updated } : u);
    localStorage.setItem("ncbii_users", JSON.stringify(updatedUsers));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
        const updated = { ...profile, photo: reader.result };
        setProfile(updated);
        localStorage.setItem(`student_profile_${currentUser.email}`, JSON.stringify(updated));
        
        const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
        const updatedUsers = storedUsers.map((u: any) => u.email === currentUser.email ? { ...u, profile: updated } : u);
        localStorage.setItem("ncbii_users", JSON.stringify(updatedUsers));

        toast({ title: "Photo updated", description: "Your profile photo has been saved." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    const currentUser = JSON.parse(localStorage.getItem("current_user") || "{}");
    localStorage.setItem(`student_profile_${currentUser.email}`, JSON.stringify(profile));
    
    // Make sure we update the current user object with the latest profile fields
    currentUser.college = profile.college;
    currentUser.gradeLevel = profile.gradeLevel;
    currentUser.course = profile.course;
    currentUser.semester = profile.semester;
    localStorage.setItem("current_user", JSON.stringify(currentUser));
    
    const storedUsers = JSON.parse(localStorage.getItem("ncbii_users") || "[]");
    const updatedUsers = storedUsers.map((u: any) => u.email === currentUser.email ? { ...u, profile: profile, college: profile.college, gradeLevel: profile.gradeLevel, course: profile.course, semester: profile.semester } : u);
    localStorage.setItem("ncbii_users", JSON.stringify(updatedUsers));
    
    toast({ title: "Profile Saved", description: "Your profile has been updated successfully." });
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/student-dashboard">
          <Button variant="ghost" className="glass-button-outline gap-2 rounded-lg">
            <ArrowLeft size={18} /> Back
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-white">My Profile</h1>
        <Button onClick={handleSave} className="glass-button gap-2 rounded-lg">
          <Save size={18} /> Save
        </Button>
      </header>

      <main className="p-6 md:p-12 max-w-2xl mx-auto w-full">
        <Card className="glass-panel border-0 rounded-3xl overflow-hidden shadow-xl">
          <CardContent className="p-8 space-y-8">
            {/* Photo Section */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-32 h-32 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center overflow-hidden">
                {profile.photo ? (
                  <img src={profile.photo} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <User size={64} className="text-white/40" />
                )}
              </div>
              <label className="glass-button px-6 py-2 rounded-lg cursor-pointer flex items-center gap-2 font-bold">
                <Upload size={18} /> Upload Photo
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>
            </div>

            {/* Profile Fields */}
            <div className="space-y-6 border-t border-white/10 pt-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-white/60 text-sm block mb-2">Full Name</label>
                  <Input value={profile.name} onChange={(e) => updateProfile('name', e.target.value)} placeholder="Enter your name" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Email</label>
                  <Input disabled value={profile.email} onChange={(e) => updateProfile('email', e.target.value)} placeholder="Enter your email" className="glass-input h-12 rounded-lg opacity-50 cursor-not-allowed" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">ID Number</label>
                  <Input value={profile.idNumber} onChange={(e) => updateProfile('idNumber', e.target.value)} placeholder="Student ID" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Campus</label>
                  <Input disabled value="NCBII Talibon" className="glass-input h-12 rounded-lg opacity-50 cursor-not-allowed text-white font-semibold" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Type of Education</label>
                  <select 
                    value={profile.college || ""} 
                    onChange={(e) => {
                      updateMultipleFields({
                        college: e.target.value,
                        gradeLevel: '',
                        course: '',
                        semester: ''
                      });
                    }} 
                    className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                  >
                    <option value="" disabled className="text-black">Select Type</option>
                    <option value="JHS" className="text-black">Junior High School (JHS)</option>
                    <option value="SHS" className="text-black">Senior High School (SHS)</option>
                    <option value="College" className="text-black">College</option>
                  </select>
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Grade/Year Level</label>
                  <select 
                    value={profile.gradeLevel || ""} 
                    onChange={(e) => updateProfile('gradeLevel', e.target.value)} 
                    className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                  >
                    <option value="" disabled className="text-black">Select Level</option>
                    {profile.college === 'JHS' ? (
                      <>
                        <option value="Grade 7" className="text-black">Grade 7</option>
                        <option value="Grade 8" className="text-black">Grade 8</option>
                        <option value="Grade 9" className="text-black">Grade 9</option>
                        <option value="Grade 10" className="text-black">Grade 10</option>
                      </>
                    ) : profile.college === 'SHS' ? (
                      <>
                        <option value="Grade 11" className="text-black">Grade 11</option>
                        <option value="Grade 12" className="text-black">Grade 12</option>
                      </>
                    ) : profile.college === 'College' ? (
                      <>
                        <option value="1st Year" className="text-black">1st Year</option>
                        <option value="2nd Year" className="text-black">2nd Year</option>
                        <option value="3rd Year" className="text-black">3rd Year</option>
                        <option value="4th Year" className="text-black">4th Year</option>
                      </>
                    ) : null}
                  </select>
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Course / Strand</label>
                  {profile.college === 'JHS' ? (
                    <Input disabled value="N/A" className="glass-input h-12 rounded-lg opacity-50 cursor-not-allowed" />
                  ) : profile.college === 'SHS' ? (
                    <select 
                      value={profile.course || ""} 
                      onChange={(e) => updateProfile('course', e.target.value)} 
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                    >
                      <option value="" disabled className="text-black">Select Strand</option>
                      <option value="TVL-ICT" className="text-black">TVL-ICT</option>
                      <option value="STEM" className="text-black">STEM</option>
                      <option value="HUMMS" className="text-black">HUMMS</option>
                      <option value="Other" className="text-black">Other</option>
                    </select>
                  ) : profile.college === 'College' ? (
                    <select 
                      value={profile.course || ""} 
                      onChange={(e) => updateProfile('course', e.target.value)} 
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                    >
                      <option value="" disabled className="text-black">Select Course</option>
                      <option value="BSIS" className="text-black">BSIS</option>
                      <option value="BTLED-ICT" className="text-black">BTLED-ICT</option>
                      <option value="DIT" className="text-black">DIT</option>
                    </select>
                  ) : (
                    <Input disabled value="Select Education Type First" className="glass-input h-12 rounded-lg opacity-50 cursor-not-allowed" />
                  )}
                  {profile.college === 'SHS' && profile.course === 'Other' && (
                    <Input 
                      className="glass-input h-12 rounded-lg mt-2" 
                      placeholder="Please specify your strand" 
                    />
                  )}
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="text-white/60 text-sm block mb-2">Complete Class Information</label>
                  <div className="bg-white/5 border border-white/10 rounded-lg h-12 px-4 flex items-center text-white/80 font-medium">
                    {[profile.college, profile.course, profile.gradeLevel, profile.semester].filter(Boolean).join(" • ") || "Incomplete class details"}
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Semester</label>
                  {(profile.college === 'JHS' || profile.college === 'SHS') ? (
                    <select 
                      value={profile.semester || ""} 
                      onChange={(e) => updateProfile('semester', e.target.value)} 
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                    >
                      <option value="" disabled className="text-black">Select Grading Period</option>
                      <option value="1st" className="text-black">1st Grading</option>
                      <option value="2nd" className="text-black">2nd Grading</option>
                      <option value="3rd" className="text-black">3rd Grading</option>
                      <option value="4th" className="text-black">4th Grading</option>
                    </select>
                  ) : profile.college === 'College' ? (
                    <select 
                      value={profile.semester || ""} 
                      onChange={(e) => updateProfile('semester', e.target.value)} 
                      className="w-full bg-black/40 backdrop-blur-md border border-white/20 text-white focus:bg-black/60 focus:ring-2 focus:ring-white/30 transition-all duration-300 h-12 rounded-lg px-4"
                    >
                      <option value="" disabled className="text-black">Select Semester</option>
                      <option value="1st" className="text-black">1st Semester</option>
                      <option value="2nd" className="text-black">2nd Semester</option>
                    </select>
                  ) : (
                    <Input disabled value="Select Education Type First" className="glass-input h-12 rounded-lg opacity-50 cursor-not-allowed" />
                  )}
                </div>
              </div>
            </div>

            {/* Change Password Section */}
            <div className="space-y-6 border-t border-white/10 pt-8">
              <h3 className="text-xl font-bold text-white flex items-center gap-2"><Lock size={20}/> Security</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
                <div>
                  <label className="text-white/60 text-sm block mb-2">Current Password</label>
                  <div className="relative">
                    <Input value={currentPasswordInput} onChange={(e) => setCurrentPasswordInput(e.target.value)} type={showCurrentPassword ? "text" : "password"} placeholder="Enter current password" className="glass-input h-12 rounded-lg pr-12" />
                    <button type="button" onClick={() => setShowCurrentPassword(!showCurrentPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
                      {showCurrentPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">New Password</label>
                  <div className="relative">
                    <Input value={newPasswordInput} onChange={(e) => setNewPasswordInput(e.target.value)} type={showNewPassword ? "text" : "password"} placeholder="Enter new password" className="glass-input h-12 rounded-lg pr-12" />
                    <button type="button" onClick={() => setShowNewPassword(!showNewPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors">
                      {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              </div>
              <Button onClick={handleChangePassword} className="glass-button px-6 py-2 rounded-lg font-bold">
                Update Password
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}