
"use client";

type Props = {
  videoUrl?: string;
};

export default function VideoPlayer({ videoUrl }: Props) {
  const url = videoUrl || "";

  if (!url) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl bg-gray-900 text-white">
        Video not available yet.
      </div>
    );
  }

  const isMP4 = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);

  if (isMP4) {
    return (
      <div className="overflow-hidden rounded-xl bg-black shadow-lg">
        <video
          key={url}
          className="aspect-video w-full"
          controls
          playsInline
          preload="metadata"
        >
          <source src={url} />
          Your browser does not support video playback.
        </video>
      </div>
    );
  }

  let embedUrl = url;

  if (url.includes("watch?v=")) {
    const videoId = url.split("watch?v=")[1].split("&")[0];
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  } else if (url.includes("youtu.be/")) {
    const videoId = url.split("youtu.be/")[1].split("?")[0];
    embedUrl = `https://www.youtube.com/embed/${videoId}`;
  }

  return (
    <div className="overflow-hidden rounded-xl bg-black shadow-lg">
      <iframe
        className="aspect-video w-full"
        src={embedUrl}
        title="Lesson Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  );
}
