import ProfileCard from "@/components/student/ProfileCard";
import ProfileStats from "@/components/student/ProfileStats";
import ProfileForm from "@/components/student/ProfileForm";
import ChangePassword from "@/components/student/ChangePassword";

export default function StudentProfile() {
  return (
    <div className="p-8 bg-gray-100 min-h-screen">

      <h1 className="text-4xl font-bold mb-8">
        My Profile
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">

        <div className="space-y-8">

          <ProfileCard />

          <ProfileStats />

        </div>

        <div className="lg:col-span-2 space-y-8">

          <ProfileForm />

          <ChangePassword />

        </div>

      </div>

    </div>
  );
}