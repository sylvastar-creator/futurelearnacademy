"use client";

import { useState } from "react";

import { storage, auth } from "@/lib/firebase";

import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

import { addSubmission } from "@/lib/firestore/submissionService";

interface Props {
  courseId: string;
  assignmentId: string;
  submission?: any;
}

export default function AssignmentUpload({
  courseId,
  assignmentId,
  submission,
}: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  async function upload() {
    if (!file) {
      alert("Please choose a file.");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowedTypes.includes(file.type)) {
      alert("Only PDF or Word files are allowed.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert("Maximum file size is 10 MB.");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("Please login first.");
      return;
    }

    try {
      setUploading(true);

      const storageRef = ref(
        storage,
        `assignments/${courseId}/${assignmentId}/${user.uid}_${Date.now()}_${file.name}`
      );

      await uploadBytes(storageRef, file);

      const url = await getDownloadURL(storageRef);

      await addSubmission({
        studentId: user.uid,
        courseId,
        assignmentId,
        fileName: file.name,
        fileUrl: url,
      });

      alert("Assignment submitted successfully.");

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="bg-white shadow rounded-xl p-6 mt-8">
      <h2 className="text-2xl font-bold mb-6">
        Assignment Submission
      </h2>

      {submission && (
        <div className="mb-6 rounded-lg border border-green-300 bg-green-50 p-5">
          <h3 className="text-lg font-bold text-green-700">
            ✅ Assignment Already Submitted
          </h3>

          <div className="mt-4 space-y-2">
            <p>
              <strong>Marks:</strong>{" "}
              {submission.marks ?? "Pending"}
            </p>

            <p>
              <strong>Feedback:</strong>{" "}
              {submission.feedback || "Awaiting Review"}
            </p>

            <a
              href={submission.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-700 underline font-medium"
            >
              View Submitted File
            </a>
          </div>
        </div>
      )}

      {!submission && (
        <>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            className="border rounded-lg p-3 w-full"
            onChange={(e) =>
              setFile(e.target.files?.[0] || null)
            }
          />

          {file && (
            <div className="mt-4 text-gray-600">
              <p>
                <strong>Selected File:</strong>{" "}
                {file.name}
              </p>

              <p>
                Size: {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}

          <button
            onClick={upload}
            disabled={uploading}
            className={`mt-6 w-full py-3 rounded-lg text-white font-semibold transition ${
              uploading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-cyan-600 hover:bg-cyan-700"
            }`}
          >
            {uploading
              ? "Uploading..."
              : "Submit Assignment"}
          </button>

          <p className="mt-3 text-sm text-gray-500">
            Allowed formats: PDF, DOC, DOCX (Maximum 10 MB)
          </p>
        </>
      )}
    </div>
  );
}