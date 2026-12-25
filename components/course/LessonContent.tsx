
"use client";

interface Props {
  lesson: any;
}

export default function LessonContent({ lesson }: Props) {
  if (!lesson) return null;

  return (
    <div className="mt-6 rounded-xl bg-white p-6 shadow">
      <h2 className="text-2xl font-bold text-gray-900">
        {lesson.title}
      </h2>

      <p className="mt-4 text-gray-600">
        {lesson.description}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {lesson.htmlUrl && (
          <a
            href={lesson.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-600 px-5 py-3 text-white hover:bg-blue-700"
          >
            Open Learning Material
          </a>
        )}

        {lesson.teacherGuideUrl && (
          <a
            href={lesson.teacherGuideUrl}
            target="_blank"
            rel="noopener noreferrer"
            download
            className="rounded-lg bg-purple-600 px-5 py-3 text-white hover:bg-purple-700"
          >
            Download Teacher Guide
          </a>
        )}

        {lesson.pdfUrl && (
          <a
            href={lesson.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700"
          >
            Download Notes
          </a>
        )}
      </div>
    </div>
  );
}
