"use client";

import { useEffect, useState } from "react";

import {
  getWorkflow,
  schedulePublish,
  scheduleUnpublish,
} from "@/lib/firestore/courseWorkflowService";

interface Props {
  courseId: string;
}

export default function PublishScheduleForm({
  courseId,
}: Props) {

  const [workflow, setWorkflow] = useState<any>(null);

  const [publishDate, setPublishDate] = useState("");

  const [publishTime, setPublishTime] = useState("");

  const [unpublishDate, setUnpublishDate] = useState("");

  const [unpublishTime, setUnpublishTime] = useState("");

  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");

  useEffect(() => {
    loadWorkflow();
  }, [courseId]);

  async function loadWorkflow() {

    const data = await getWorkflow(courseId);

    if (!data) return;

    setWorkflow(data);

    if (data.scheduledPublish) {

      const d = data.scheduledPublish.toDate();

      setPublishDate(
        d.toISOString().substring(0,10)
      );

      setPublishTime(
        d.toTimeString().substring(0,5)
      );

    }

    if (data.scheduledUnpublish) {

      const d = data.scheduledUnpublish.toDate();

      setUnpublishDate(
        d.toISOString().substring(0,10)
      );

      setUnpublishTime(
        d.toTimeString().substring(0,5)
      );

    }

  }

  async function saveSchedule() {

    if (!workflow) return;

    setSaving(true);

    setMessage("");

    try {

      if (
        publishDate &&
        publishTime
      ) {

        const publish = new Date(
          `${publishDate}T${publishTime}:00`
        );

        await schedulePublish(
          workflow.id,
          publish
        );

      }

      if (
        unpublishDate &&
        unpublishTime
      ) {

        const unpublish = new Date(
          `${unpublishDate}T${unpublishTime}:00`
        );

        await scheduleUnpublish(
          workflow.id,
          unpublish
        );

      }

      setMessage(
        "Schedule saved successfully."
      );

      loadWorkflow();

    } catch (err) {

      console.error(err);

      setMessage(
        "Unable to save schedule."
      );

    }

    setSaving(false);

  }

  function clearPublish() {

    setPublishDate("");

    setPublishTime("");

  }

  function clearUnpublish() {

    setUnpublishDate("");

    setUnpublishTime("");

  }

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold">

        Publish Schedule

      </h2>

      <div className="grid grid-cols-2 gap-6 mt-8">

        <div>

          <label className="font-semibold">

            Publish Date

          </label>

          <input
            type="date"
            value={publishDate}
            onChange={(e)=>
              setPublishDate(
                e.target.value
              )
            }
            className="mt-2 border rounded-lg p-3 w-full"
          />

        </div>

        <div>

          <label className="font-semibold">

            Publish Time

          </label>

          <input
            type="time"
            value={publishTime}
            onChange={(e)=>
              setPublishTime(
                e.target.value
              )
            }
            className="mt-2 border rounded-lg p-3 w-full"
          />

        </div>

        <div>

          <label className="font-semibold">

            Unpublish Date

          </label>

          <input
            type="date"
            value={unpublishDate}
            onChange={(e)=>
              setUnpublishDate(
                e.target.value
              )
            }
            className="mt-2 border rounded-lg p-3 w-full"
          />

        </div>

        <div>

          <label className="font-semibold">

            Unpublish Time

          </label>

          <input
            type="time"
            value={unpublishTime}
            onChange={(e)=>
              setUnpublishTime(
                e.target.value
              )
            }
            className="mt-2 border rounded-lg p-3 w-full"
          />

        </div>

      </div>

      <div className="mt-8 flex gap-4 flex-wrap">

        <button
          onClick={saveSchedule}
          disabled={saving}
          className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg"
        >
          {saving
            ? "Saving..."
            : "Save Schedule"}
        </button>

        <button
          onClick={clearPublish}
          className="bg-yellow-500 text-white px-6 py-3 rounded-lg"
        >
          Clear Publish
        </button>

        <button
          onClick={clearUnpublish}
          className="bg-red-600 text-white px-6 py-3 rounded-lg"
        >
          Clear Unpublish
        </button>

      </div>

      {message && (

        <div className="mt-6 p-4 rounded-lg bg-green-50 border border-green-300">

          {message}

        </div>

      )}

    </div>

  );

}