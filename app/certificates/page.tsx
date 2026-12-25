
"use client";

export default function Certificate() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-4xl bg-white shadow-2xl p-10 md:p-16 rounded-xl text-center border-8 border-double border-yellow-500">

        <p className="text-lg font-semibold tracking-widest text-gray-500 mb-6">
          FUTURE LEARN ACADEMY
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-cyan-700">
          Certificate of Completion
        </h1>

        <p className="mt-8 text-xl">
          This certifies that
        </p>

        <h2 className="text-4xl font-bold my-6 text-gray-800">
          Student Name
        </h2>

        <p className="text-lg">
          has successfully completed
        </p>

        <h3 className="text-2xl md:text-3xl font-semibold mt-4">
          Artificial Intelligence Master Course
        </h3>

        <p className="mt-8 text-gray-500">
          Awarded in recognition of successful course completion.
        </p>

        <div className="mt-12 flex justify-between text-sm text-gray-600">
          <div>
            <div className="border-t border-gray-400 pt-2">
              Course Instructor
            </div>
          </div>

          <div>
            <div className="border-t border-gray-400 pt-2">
              Date of Issue
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="mt-10 px-8 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg print:hidden"
        >
          Download / Print Certificate
        </button>

      </div>

      <style jsx global>{`
        @media print {
          body {
            background: white !important;
          }

          @page {
            size: landscape;
            margin: 10mm;
          }

          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
