"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  getCourse,
  updateCourse,
} from "@/lib/firestore/courseService";

export default function EditCoursePage() {
  const { id } = useParams();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  useEffect(() => {
    async function loadCourse() {
      const data = await getCourse(id as string);

      if (!data) {
        alert("Course not found");
        router.push("/admin/courses");
        return;
      }

      setCourse({
        title: data.title || "",
        description: data.description || "",
        instructor: data.instructor || "",
        category: data.category || "",
        price: String(data.price || ""),
        duration: data.duration || "",
        lessons: String(data.lessons || ""),
        image: data.image || "",
        published: data.published ?? true,
      });

      setLoading(false);
    }

    loadCourse();
  }, [id, router]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    setCourse({
      ...course,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setSaving(true);

      await updateCourse(id as string, {
        ...course,
        price: Number(course.price),
        lessons: Number(course.lessons),
      });

      alert("Course Updated Successfully!");

      router.push("/admin/courses");
    } catch (err) {
      console.error(err);
      alert("Unable to update course.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-20 text-2xl">
        Loading Course...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow rounded-xl p-8">

      <h1 className="text-4xl font-bold mb-8">
        Edit Course
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >

        <input
          name="title"
          value={course.title}
          onChange={handleChange}
          placeholder="Course Title"
          className="w-full border rounded-lg p-3"
        />

        <textarea
          name="description"
          value={course.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border rounded-lg p-3 h-32"
        />

        <input
          name="instructor"
          value={course.instructor}
          onChange={handleChange}
          placeholder="Instructor"
          className="w-full border rounded-lg p-3"
        />

        <input
          name="category"
          value={course.category}
          onChange={handleChange}
          placeholder="Category"
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          name="price"
          value={course.price}
          onChange={handleChange}
          placeholder="Price"
          className="w-full border rounded-lg p-3"
        />

        <input
          name="duration"
          value={course.duration}
          onChange={handleChange}
          placeholder="Duration"
          className="w-full border rounded-lg p-3"
        />

        <input
          type="number"
          name="lessons"
          value={course.lessons}
          onChange={handleChange}
          placeholder="Lessons"
          className="w-full border rounded-lg p-3"
        />

        <input
          name="image"
          value={course.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full border rounded-lg p-3"
        />

        <button
          type="submit"
          disabled={saving}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-8 py-3 rounded-lg"
        >
          {saving ? "Updating..." : "Update Course"}
        </button>

      </form>

    </div>
  );
}