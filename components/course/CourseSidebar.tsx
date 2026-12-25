"use client";

interface Props {
  lessons: any[];
  currentLesson: any;
  completedLessons?: string[];
  onSelect: (lesson: any) => void;
}

export default function CourseSidebar({
  lessons,
  currentLesson,
  completedLessons = [],
  onSelect,
}: Props) {
  const progress =
    lessons.length > 0
      ? Math.round(
          (completedLessons.length / lessons.length) * 100
        )
      : 0;

  return (
    <div className="w-80 bg-white border-r overflow-y-auto">

      {/* Header */}

      <div className="p-5 border-b">

        <h2 className="text-2xl font-bold">
          Course Lessons
        </h2>

        <div className="mt-5">

          <div className="flex justify-between text-sm mb-2">

            <span>Progress</span>

            <span>
              {completedLessons.length}/{lessons.length}
            </span>

          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">

            <div
              className="bg-green-600 h-3 rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
              }}
            />

          </div>

          <p className="mt-2 text-sm text-gray-500">

            {progress}% Completed

          </p>

        </div>

      </div>

      {/* Lesson List */}

      {lessons.map((lesson) => {

        const completed =
          completedLessons.includes(lesson.id);

        const current =
          currentLesson?.id === lesson.id;

        return (

          <button
            key={lesson.id}
            onClick={() => onSelect(lesson)}
            className={`

              w-full

              text-left

              p-5

              border-b

              transition

              hover:bg-cyan-50

              ${
                current
                  ? "bg-cyan-100"
                  : ""
              }

            `}
          >

            <div className="flex justify-between items-center">

              <div>

                <h3 className="font-bold">

                  {lesson.order}. {lesson.title}

                </h3>

                <p className="text-sm text-gray-500">

                  {lesson.duration}

                </p>

              </div>

              <div className="text-xl">

                {completed ? (
                  <span className="text-green-600">
                    ✔
                  </span>
                ) : current ? (
                  <span className="text-blue-600">
                    ▶
                  </span>
                ) : (
                  <span className="text-gray-400">
                    ○
                  </span>
                )}

              </div>

            </div>

          </button>

        );

      })}

    </div>
  );
}