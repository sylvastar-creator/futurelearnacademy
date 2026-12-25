import StudentNavbar from "@/components/student/StudentNavbar";
import StudentSidebar from "@/components/student/StudentSidebar";
import ContinueLearning from "@/components/student/ContinueLearning";
import DashboardStats from "@/components/student/DashboardStats";
import RecentCourses from "@/components/student/RecentCourses";
import GamificationCard from "@/components/student/GamificationCard";

export default function StudentDashboard() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <StudentSidebar />

      <div className="flex-1">

        <StudentNavbar />

        <main className="p-8">

          <h1 className="text-4xl font-bold mb-8">
            Welcome Back 👋
          </h1>

          <ContinueLearning />

          <DashboardStats />

          <GamificationCard />

          <RecentCourses />

        </main>

      </div>

    </div>
  );
}