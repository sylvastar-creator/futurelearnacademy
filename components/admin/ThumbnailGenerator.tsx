"use client";

import { useState } from "react";

interface Props {

  thumbnail:string;

  onChange:(url:string)=>void;

}

export default function ThumbnailGenerator({

  thumbnail,

  onChange,

}:Props){

  const [preview,setPreview]=useState(thumbnail);

  function upload(e:any){

    const file=e.target.files?.[0];

    if(!file) return;

    const url=URL.createObjectURL(file);

    setPreview(url);

    onChange(url);

  }

  return(

    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-6">

        Video Thumbnail

      </h2>

      {preview ? (

        <img

          src={preview}

          className="rounded-lg mb-6 max-h-60"

        />

      ) : (

        <div className="border rounded-lg p-10 text-center text-gray-500">

          No Thumbnail

        </div>

      )}

      <input

        type="file"

        accept="image/*"

        onChange={upload}

      />

    </div>

  );

}