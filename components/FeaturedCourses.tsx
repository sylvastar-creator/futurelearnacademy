"use client";

import { motion } from "framer-motion";

const courses = [
  {
    title: "Artificial Intelligence",
    level: "Beginner to Advanced",
    duration: "30 Hours",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800",
  },
  {
    title: "Python Programming",
    level: "Beginner",
    duration: "25 Hours",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
  },
  {
    title: "Linux Administration",
    level: "Intermediate",
    duration: "20 Hours",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center mb-16">
          Featured Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {courses.map((course, index) => (

            <motion.div
              whileHover={{ y: -10 }}
              key={index}
              className="bg-white rounded-2xl shadow-xl overflow-hidden"
            >

              <img
                src={course.image}
                className="h-56 w-full object-cover"
              />

              <div className="p-6">

                <h3 className="text-2xl font-bold">
                  {course.title}
                </h3>

                <p className="mt-3 text-gray-600">
                  {course.level}
                </p>

                <p className="text-cyan-600 mt-2">
                  {course.duration}
                </p>

                <button className="mt-6 w-full bg-cyan-500 hover:bg-cyan-600 text-white py-3 rounded-lg">
                  View Course
                </button>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}