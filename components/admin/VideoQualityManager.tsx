"use client";

import { useState } from "react";

interface Quality {
  label: string;
  url: string;
}

interface Props {
  value: Quality[];
  onChange: (qualities: Quality[]) => void;
}

export default function VideoQualityManager({
  value,
  onChange,
}: Props) {

  const [qualities, setQualities] = useState<Quality[]>(value || []);

  function addQuality() {

    const updated = [
      ...qualities,
      {
        label: "",
        url: "",
      },
    ];

    setQualities(updated);
    onChange(updated);

  }

  function removeQuality(index: number) {

    const updated = [...qualities];

    updated.splice(index, 1);

    setQualities(updated);

    onChange(updated);

  }

  function updateQuality(
    index: number,
    field: keyof Quality,
    val: string
  ) {

    const updated = [...qualities];

    updated[index][field] = val;

    setQualities(updated);

    onChange(updated);

  }

  return (

    <div className="bg-white rounded-xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-xl font-bold">

          Video Quality Manager

        </h2>

        <button
          onClick={addQuality}
          className="bg-cyan-600 text-white px-4 py-2 rounded-lg"
        >
          + Add Quality
        </button>

      </div>

      {qualities.length === 0 && (

        <div className="text-gray-500">

          No quality variants added.

        </div>

      )}

      {qualities.map((item, index) => (

        <div
          key={index}
          className="grid grid-cols-12 gap-3 mb-4"
        >

          <div className="col-span-3">

            <input
              className="border rounded-lg p-3 w-full"
              placeholder="720p"
              value={item.label}
              onChange={(e)=>
                updateQuality(
                  index,
                  "label",
                  e.target.value
                )
              }
            />

          </div>

          <div className="col-span-8">

            <input
              className="border rounded-lg p-3 w-full"
              placeholder="Playback URL"
              value={item.url}
              onChange={(e)=>
                updateQuality(
                  index,
                  "url",
                  e.target.value
                )
              }
            />

          </div>

          <div className="col-span-1">

            <button
              onClick={()=>removeQuality(index)}
              className="bg-red-600 text-white rounded-lg px-3 py-3"
            >
              ✕
            </button>

          </div>

        </div>

      ))}

    </div>

  );

}