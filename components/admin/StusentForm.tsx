
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, doc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  createStudent,
  updateStudent,
} from "@/lib/firestore/studentService";

interface StudentFormProps {
  student?: any;
}

const initialForm = {
  admissionNo: "",
  fullName: "",
  email: "",
  mobile: "",
  photo: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  pincode: "",
  parentName: "",
  parentMobile: "",
  occupation: "",
  qualification: "",
  status: "Active",
};

export default function StudentForm({ student }: StudentFormProps) {
  const router = useRouter();
  const isEditing = Boolean(student);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (student) {
      setForm({
        ...initialForm,
        ...student,
        status: student.status || "Active",
      });
    }
  }, [student]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      if (isEditing) {
        const uid = student.id || student.uid;

        if (!uid) {
          throw new Error("Student ID is missing.");
        }

        await updateStudent(uid, {
          ...form,
          status: form.status as "Active" | "Inactive" | "Blocked",
        });
      } else {
        const uid = doc(collection(db, "students")).id;

        await createStudent({
          ...form,
          uid,
          enrolledCourses: 0,
          completedCourses: 0,
          certificates: 0,
          badges: 0,
          totalLearningHours: 0,
          status: form.status as "Active" | "Inactive" | "Blocked",
        });
      }

      alert(isEditing ? "Student updated successfully." : "Student created successfully.");
      router.push("/admin/students");
      router.refresh();
    } catch (err) {
      console.error("Student save error:", err);
      setError(
        isEditing
          ? "Unable to update student. Please check database access."
          : "Unable to save student. Please check database access."
      );
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    ["admissionNo", "Admission Number"],
    ["fullName", "Full Name"],
    ["email", "Email Address"],
    ["mobile", "Mobile Number"],
    ["photo", "Photo URL"],
    ["address", "Address"],
    ["city", "City"],
    ["state", "State"],
    ["country", "Country"],
    ["pincode", "PIN Code"],
    ["parentName", "Parent Name"],
    ["parentMobile", "Parent Mobile"],
    ["occupation", "Parent Occupation"],
    ["qualification", "Qualification"],
  ];

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6 space-y-6"
    >
      <h2 className="text-xl font-semibold">
        {isEditing ? "Edit Student Information" : "Student Information"}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {fields.map(([name, label]) => (
          <div key={name}>
            <label className="block text-sm font-medium mb-2">
              {label}
            </label>

            <input
              name={name}
              value={String(form[name as keyof typeof form] ?? "")}
              onChange={handleChange}
              required={["admissionNo", "fullName", "email", "mobile"].includes(name)}
              type={name === "email" ? "email" : "text"}
              className="w-full border rounded-lg px-4 py-3"
            />
          </div>
        ))}

        <div>
          <label className="block mb-2">Gender</label>
          <select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">Status</label>
          <select
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full border rounded-lg p-3"
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
            <option value="Blocked">Blocked</option>
          </select>
        </div>
      </div>

      {error && (
        <p className="text-red-600">{error}</p>
      )}

      <div className="flex justify-end gap-3 border-t pt-5">
        <button
          type="button"
          onClick={() => router.back()}
          disabled={saving}
          className="px-5 py-3 border rounded-lg"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="px-6 py-3 bg-cyan-600 text-white rounded-lg disabled:opacity-50"
        >
          {saving
            ? "Saving..."
            : isEditing
              ? "Update Student"
              : "Create Student"}
        </button>
      </div>
    </form>
  );
}
