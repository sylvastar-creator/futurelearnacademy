"use client";

import { useEffect, useState } from "react";

import {
  getWorkflow,
  submitForReview,
  approveCourse,
  rejectCourse,
  publishCourse,
  unpublishCourse,
  archiveCourse,
  restoreCourse,
} from "@/lib/firestore/courseWorkflowService";

interface Props {
  courseId: string;
  currentUserId: string;
  isAdmin?: boolean;
}

export default function CoursePublishCard({
  courseId,
  currentUserId,
  isAdmin = false,
}: Props) {
  const [workflow, setWorkflow] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState("");

  useEffect(() => {
    loadWorkflow();
  }, [courseId]);

  async function loadWorkflow() {
    setLoading(true);

    const data = await getWorkflow(courseId);

    setWorkflow(data);

    setLoading(false);
  }

  async function submitReview() {
    if (!workflow) return;

    await submitForReview(workflow.id);

    loadWorkflow();
  }

  async function approve() {
    if (!workflow) return;

    await approveCourse(
      workflow.id,
      currentUserId
    );

    loadWorkflow();
  }

  async function reject() {
    if (!workflow) return;

    await rejectCourse(
      workflow.id,
      comments
    );

    setComments("");

    loadWorkflow();
  }

  async function publish() {
    if (!workflow) return;

    await publishCourse(
      workflow.id,
      currentUserId
    );

    loadWorkflow();
  }

  async function unpublish() {
    if (!workflow) return;

    await unpublishCourse(workflow.id);

    loadWorkflow();
  }

  async function archive() {
    if (!workflow) return;

    await archiveCourse(workflow.id);

    loadWorkflow();
  }

  async function restore() {
    if (!workflow) return;

    await restoreCourse(workflow.id);

    loadWorkflow();
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow p-6">
        Loading...
      </div>
    );
  }

  if (!workflow) {
    return (
      <div className="bg-red-50 border border-red-300 rounded-xl p-6">
        Workflow not found.
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <div className="flex justify-between items-center">

        <div>

          <h2 className="text-2xl font-bold">

            Course Publish Workflow

          </h2>

          <p className="text-gray-500 mt-2">

            Current Status

          </p>

        </div>

        <span
          className={`px-4 py-2 rounded-full text-white

          ${
            workflow.status === "Draft"
              ? "bg-gray-600"
              : workflow.status === "Review"
              ? "bg-orange-500"
              : workflow.status === "Approved"
              ? "bg-blue-600"
              : workflow.status === "Published"
              ? "bg-green-600"
              : workflow.status === "Archived"
              ? "bg-red-600"
              : "bg-black"
          }
          `}
        >
          {workflow.status}
        </span>

      </div>

      <hr className="my-6" />

      <div className="grid grid-cols-2 gap-4">

        <div>

          <p className="text-sm text-gray-500">

            Version

          </p>

          <h3 className="font-bold">

            v{workflow.version}

          </h3>

        </div>

        <div>

          <p className="text-sm text-gray-500">

            Published

          </p>

          <h3>

            {workflow.publishDate
              ? workflow.publishDate
                  .toDate()
                  .toLocaleString()
              : "-"}

          </h3>

        </div>

      </div>

      <div className="mt-8 flex flex-wrap gap-3">

        {workflow.status === "Draft" && (

          <button
            onClick={submitReview}
            className="bg-orange-500 text-white px-5 py-2 rounded-lg"
          >
            Submit For Review
          </button>

        )}

        {workflow.status === "Review" &&
          isAdmin && (

            <>
              <button
                onClick={approve}
                className="bg-green-600 text-white px-5 py-2 rounded-lg"
              >
                Approve
              </button>

              <button
                onClick={reject}
                className="bg-red-600 text-white px-5 py-2 rounded-lg"
              >
                Reject
              </button>
            </>

        )}

        {workflow.status === "Approved" &&
          isAdmin && (

            <button
              onClick={publish}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              Publish
            </button>

        )}

        {workflow.status === "Published" && (

          <>
            <button
              onClick={unpublish}
              className="bg-yellow-600 text-white px-5 py-2 rounded-lg"
            >
              Unpublish
            </button>

            <button
              onClick={archive}
              className="bg-red-600 text-white px-5 py-2 rounded-lg"
            >
              Archive
            </button>
          </>

        )}

        {workflow.status === "Archived" && (

          <button
            onClick={restore}
            className="bg-cyan-600 text-white px-5 py-2 rounded-lg"
          >
            Restore
          </button>

        )}

      </div>

      {workflow.status === "Review" &&
        isAdmin && (

          <div className="mt-6">

            <textarea
              rows={4}
              className="w-full border rounded-lg p-3"
              value={comments}
              onChange={(e) =>
                setComments(e.target.value)
              }
              placeholder="Reason for rejection..."
            />

          </div>

      )}

    </div>
  );
}