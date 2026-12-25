"use client";

interface Props {

  value: string;

  onChange: (value: string) => void;

}

export default function LessonNotesEditor({

  value,

  onChange,

}: Props) {

  return (

    <div className="space-y-2">

      <label className="font-semibold">

        Lesson Notes

      </label>

      <textarea

        rows={15}

        value={value}

        onChange={(e)=>onChange(e.target.value)}

        className="w-full border rounded-lg p-4"

        placeholder="Write lesson notes here..."

      />

      <p className="text-sm text-gray-500">

        Supports Markdown / HTML (future upgrade)

      </p>

    </div>

  );

}