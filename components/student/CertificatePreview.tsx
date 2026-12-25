"use client";

interface Props {
  course: any;
}

export default function CertificatePreview({
  course,
}: Props) {

  return (

<div className="bg-white shadow-xl rounded-xl p-12 border-8 border-cyan-600">

<h1 className="text-center text-5xl font-bold text-cyan-700">

Certificate of Completion

</h1>

<p className="text-center mt-8 text-xl">

This certifies that

</p>

<h2 className="text-center text-4xl font-bold my-8">

Future Learn Student

</h2>

<p className="text-center">

has successfully completed

</p>

<h3 className="text-center text-3xl font-semibold mt-6">

{course.title}

</h3>

<p className="text-center mt-10">

Issued by

</p>

<h3 className="text-center font-bold text-cyan-700 text-2xl">

Future Learn Academy

</h3>

</div>

  );

}