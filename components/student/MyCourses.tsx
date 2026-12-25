"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";

import { getMyCourses } from "@/lib/firestore/enrollmentService";

import CourseCard from "./CourseCard";

export default function MyCourses() {

    const [courses, setCourses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCourses();
    }, []);

    async function loadCourses() {

        const user = auth.currentUser;

        if (!user) {
            setLoading(false);
            return;
        }

        const result = await getMyCourses(user.uid);

        setCourses(result);

        setLoading(false);
    }

    if (loading) {

        return (
            <div className="bg-white rounded-xl shadow-lg p-8">
                Loading Courses...
            </div>
        );

    }

    return (

        <div className="bg-white rounded-xl shadow-lg p-8">

            <div className="flex justify-between items-center mb-8">

                <h2 className="text-2xl font-bold">

                    My Courses

                </h2>

                <span className="text-gray-500">

                    {courses.length} Courses

                </span>

            </div>

            <div className="grid lg:grid-cols-3 gap-6">

                {courses.map(course => (

                    <CourseCard
                        key={course.id}
                        course={course}
                    />

                ))}

            </div>

        </div>

    );

}