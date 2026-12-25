"use client";

interface Props {
  course: any;
  onPreview: () => void;
}

export default function CertificateCard({
  course,
  onPreview,
}: Props) {

  return (

    <div className="bg-white rounded-xl shadow p-6">

      <h2 className="text-2xl font-bold">
        {course.title}
      </h2>

      <p className="text-gray-500 mt-3">
        Completed Successfully
      </p>

      <div className="mt-6 flex gap-4">

        <button
          onClick={onPreview}
          className="bg-cyan-600 text-white px-5 py-3 rounded-lg"
        >
          Preview
        </button>

      </div>

    </div>

  );

}