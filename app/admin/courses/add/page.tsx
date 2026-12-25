"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { addCourse } from "@/lib/firestore/courseService";

export default function AddCoursePage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const [course, setCourse] = useState({
    title: "",
    description: "",
    instructor: "",
    category: "",
    price: "",
    duration: "",
    lessons: "",
    image: "",
    published: true,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    try {
      setLoading(true);

      await addCourse({
        ...course,
        price: Number(course.price),
        lessons: Number(course.lessons),
      });

      alert("✅ Course Added Successfully!");

      router.push("/admin/courses");
    } catch (err) {
      console.error(err);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow rounded-xl p-8">

      <h1 className="text-4xl font-bold mb-8">
        Add New Course
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        <input
          name="title"
          placeholder="Course Title"
          value={course.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <textarea
          name="description"
          placeholder="Course Description"
          value={course.description}
          onChange={handleChange}
          className="w-full border rounded-lg p-3 h-32"
          required
        />

        <input
          name="instructor"
          placeholder="Instructor"
          value={course.instructor}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          name="category"
          placeholder="Category"
          value={course.category}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={course.price}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          name="duration"
          placeholder="Duration (Example: 8 Weeks)"
          value={course.duration}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          name="lessons"
          type="number"
          placeholder="Total Lessons"
          value={course.lessons}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          name="image"
          placeholder="Course Image URL"
          value={course.image}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg"
        >
          {loading ? "Saving..." : "Save Course"}
        </button>

      </form>

    </div>
  );
}