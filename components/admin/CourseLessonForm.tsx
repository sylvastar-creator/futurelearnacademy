"use client";

import { useState } from "react";
import LessonVideoUploader from "./LessonVideoUploader";
import LessonResourceUploader from "./LessonResourceUploader";
import LessonNotesEditor from "./LessonNotesEditor";
import LessonPreview from "./LessonPreview";

interface Props {
  initialData?: any;
  onSubmit: (data: any) => void;
}

const lessonTypes = [
  "video",
  "text",
  "pdf",
  "audio",
  "image",
  "youtube",
  "vimeo",
  "external",
  "live",
  "quiz",
  "assignment",
  "scorm",
];

export default function CourseLessonForm({
  initialData,
  onSubmit,
}: Props) {
  const [form, setForm] = useState({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    description: initialData?.description || "",
    lessonType: initialData?.lessonType || "video",
    videoUrl: initialData?.videoUrl || "",
    youtubeUrl: initialData?.youtubeUrl || "",
    vimeoUrl: initialData?.vimeoUrl || "",
    externalUrl: initialData?.externalUrl || "",
    pdfUrl: initialData?.pdfUrl || "",
    duration: initialData?.duration || 0,
    order: initialData?.order || 1,
    freePreview: initialData?.freePreview ?? false,
    downloadable: initialData?.downloadable ?? true,
    allowDiscussion: initialData?.allowDiscussion ?? true,
    dripDays: initialData?.dripDays || 0,
    published: initialData?.published ?? true,
    transcript: initialData?.transcript || "",
    captions: initialData?.captions || "",
    resources: initialData?.resources || [],
    notes: initialData?.notes || "",
  });

  function change(e: any) {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function submit(e: any) {
    e.preventDefault();
    onSubmit(form);
  }

  return (
    <form
      onSubmit={submit}
      className="bg-white rounded-xl shadow-lg p-8 space-y-5"
    >
      <div>

        <label className="font-semibold">
          Lesson Title
        </label>

        <input
          name="title"
          value={form.title}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label className="font-semibold">
          Slug
        </label>

        <input
          name="slug"
          value={form.slug}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>
        <LessonResourceUploader
    resources={form.resources}
    onChange={(files)=>
        setForm({
            ...form,
            resources:files,
        })
        }
       />
      </div>

      <div>

        <label className="font-semibold">
          Description
        </label>

        <textarea
          rows={5}
          name="description"
          value={form.description}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label className="font-semibold">
          Lesson Type
        </label>

        <select
          name="lessonType"
          value={form.lessonType}
          onChange={change}
          className="border rounded w-full p-3"
        >
          {lessonTypes.map((type) => (
            <option key={type}>
              {type}
            </option>
          ))}
        </select>

      </div>

      <div>

        <LessonVideoUploader
    value={form.videoUrl}
    onChange={(url)=>
        setForm({
            ...form,
            videoUrl:url,
        })
       }
     />

      </div>

      <div>

        <label>YouTube URL</label>

        <input
          name="youtubeUrl"
          value={form.youtubeUrl}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label>Vimeo URL</label>

        <input
          name="vimeoUrl"
          value={form.vimeoUrl}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label>External URL</label>

        <input
          name="externalUrl"
          value={form.externalUrl}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label>PDF URL</label>

        <input
          name="pdfUrl"
          value={form.pdfUrl}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>
           <LessonNotesEditor
           value={form.notes}
           onChange={(value)=>

           setForm({

...form,

notes:value,

            })

           }

          />

      <div className="grid grid-cols-2 gap-4">

        <div>

          <label>Duration (minutes)</label>

          <input
            type="number"
            name="duration"
            value={form.duration}
            onChange={change}
            className="border rounded w-full p-3"
          />

        </div>

        <div>

          <label>Lesson Order</label>

          <input
            type="number"
            name="order"
            value={form.order}
            onChange={change}
            className="border rounded w-full p-3"
          />

        </div>

      </div>

      <div className="grid grid-cols-2 gap-4">

        <label>
          <input
            type="checkbox"
            name="freePreview"
            checked={form.freePreview}
            onChange={change}
          />

          <span className="ml-2">
            Free Preview
          </span>

        </label>

        <label>

          <input
            type="checkbox"
            name="downloadable"
            checked={form.downloadable}
            onChange={change}
          />

          <span className="ml-2">
            Downloadable
          </span>

        </label>

        <label>

          <input
            type="checkbox"
            name="allowDiscussion"
            checked={form.allowDiscussion}
            onChange={change}
          />

          <span className="ml-2">
            Discussion Enabled
          </span>

        </label>

        <label>

          <input
            type="checkbox"
            name="published"
            checked={form.published}
            onChange={change}
          />

          <span className="ml-2">
            Published
          </span>

        </label>

      </div>

      <div>

        <label>
          Drip Release (Days)
        </label>

        <input
          type="number"
          name="dripDays"
          value={form.dripDays}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label>Transcript</label>

        <textarea
          rows={5}
          name="transcript"
          value={form.transcript}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>

      <div>

        <label>Captions</label>

        <textarea
          rows={5}
          name="captions"
          value={form.captions}
          onChange={change}
          className="border rounded w-full p-3"
        />

      </div>
      <LessonPreview

        lesson={form}

        />

      <button
        className="bg-cyan-600 text-white px-8 py-3 rounded-lg"
      >
        Save Lesson
      </button>
      

    </form>
    
  );
}