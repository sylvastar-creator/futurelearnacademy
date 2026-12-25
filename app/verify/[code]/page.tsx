"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  verifyCertificate,
} from "@/lib/firestore/certificateService";

export default function VerifyPage() {

  const { code } = useParams();

  const [certificate, setCertificate] = useState<any>(null);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function load() {

      const data =
        await verifyCertificate(code as string);

      setCertificate(data);

      setLoading(false);

    }

    load();

  }, [code]);

  if (loading) {

    return (

      <div className="text-center py-20">

        Verifying Certificate...

      </div>

    );

  }

  if (!certificate) {

    return (

      <div className="max-w-3xl mx-auto py-20">

        <div className="bg-red-100 border border-red-300 rounded-xl p-10 text-center">

          <h1 className="text-4xl font-bold text-red-700">

            INVALID CERTIFICATE

          </h1>

          <p className="mt-6">

            No certificate exists with this verification code.

          </p>

        </div>

      </div>

    );

  }

  return (

    <div className="max-w-5xl mx-auto py-20">

      <div className="bg-white shadow-xl rounded-xl p-10">

        <h1 className="text-5xl font-bold text-green-700 mb-8">

          ✓ Certificate Verified

        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <div>

            <p className="text-gray-500">

              Student Name

            </p>

            <h2 className="text-2xl font-bold">

              {certificate.studentName}

            </h2>

          </div>

          <div>

            <p className="text-gray-500">

              Course

            </p>

            <h2 className="text-2xl font-bold">

              {certificate.courseName}

            </h2>

          </div>

          <div>

            <p className="text-gray-500">

              Certificate Number

            </p>

            <h2>

              {certificate.certificateNo}

            </h2>

          </div>

          <div>

            <p className="text-gray-500">

              Percentage

            </p>

            <h2>

              {certificate.percentage}%

            </h2>

          </div>

        </div>

      </div>

    </div>

  );

}