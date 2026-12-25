"use client";

import StudentSidebar from "@/components/student/StudentSidebar";
import StudentNavbar from "@/components/student/StudentNavbar";
import StatsCard from "@/components/student/StatsCard";
import ProgressCard from "@/components/student/ProgressCard";

export default function StudentDashboard() {

    return (

        <div className="flex min-h-screen bg-gray-100">

            <StudentSidebar />

            <main className="flex-1">

                <StudentNavbar />

                <div className="p-8">

                    <div className="grid grid-cols-4 gap-6">

                        <StatsCard
                            title="My Courses"
                            value={6}
                        />

                        <StatsCard
                            title="Completed"
                            value={2}
                        />

                        <StatsCard
                            title="Certificates"
                            value={2}
                        />

                        <StatsCard
                            title="Learning Hours"
                            value={48}
                        />

                    </div>

                    <div className="mt-8">

                        <ProgressCard
                            progress={35}
                        />

                    </div>

                </div>

            </main>

        </div>

    );

}