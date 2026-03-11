import { GlassContainer } from "@/components/GlassContainer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Link } from "wouter";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, User, Upload, Save } from "lucide-react";

export default function TeacherProfile() {
  const { toast } = useToast();
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("teacher_profile");
    return saved ? JSON.parse(saved) : {
      name: "",
      email: "",
      employeeId: "",
      department: "",
      specialization: "",
      officeLocation: "",
      phone: "",
      photo: null
    };
  });

  const updateProfile = (field: string, value: string) => {
    const updated = { ...profile, [field]: value };
    setProfile(updated);
    localStorage.setItem("teacher_profile", JSON.stringify(updated));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const updated = { ...profile, photo: reader.result };
        setProfile(updated);
        localStorage.setItem("teacher_profile", JSON.stringify(updated));
        toast({ title: "Photo updated", description: "Your profile photo has been saved." });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    localStorage.setItem("teacher_profile", JSON.stringify(profile));
    toast({ title: "Profile Saved", description: "Your profile has been updated successfully." });
  };

  return (
    <GlassContainer>
      <header className="p-6 flex justify-between items-center border-b border-white/10">
        <Link href="/teacher-dashboard">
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
                  <Input value={profile.email} onChange={(e) => updateProfile('email', e.target.value)} placeholder="Enter your email" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Employee ID</label>
                  <Input value={profile.employeeId} onChange={(e) => updateProfile('employeeId', e.target.value)} placeholder="Employee ID" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Department</label>
                  <Input value={profile.department} onChange={(e) => updateProfile('department', e.target.value)} placeholder="Department" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Specialization</label>
                  <Input value={profile.specialization} onChange={(e) => updateProfile('specialization', e.target.value)} placeholder="Area of specialization" className="glass-input h-12 rounded-lg" />
                </div>
                <div>
                  <label className="text-white/60 text-sm block mb-2">Office Location</label>
                  <Input value={profile.officeLocation} onChange={(e) => updateProfile('officeLocation', e.target.value)} placeholder="Office location" className="glass-input h-12 rounded-lg" />
                </div>
                <div className="md:col-span-2">
                  <label className="text-white/60 text-sm block mb-2">Phone</label>
                  <Input value={profile.phone} onChange={(e) => updateProfile('phone', e.target.value)} placeholder="Contact number" className="glass-input h-12 rounded-lg" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </GlassContainer>
  );
}