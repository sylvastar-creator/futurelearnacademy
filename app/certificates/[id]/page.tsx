
"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import QRCode from "react-qr-code";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { getCertificate } from "@/lib/firestore/certificateService";

export default function CertificatePage() {
  const params = useParams();
  const id = params.id as string;

  const [certificate, setCertificate] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await getCertificate(id);
        setCertificate(data);
      } catch (error) {
        console.error("Certificate loading failed:", error);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      load();
    }
  }, [id]);

  async function downloadPDF() {
    if (!certificateRef.current || downloading) return;

    try {
      setDownloading(true);

      const canvas = await html2canvas(certificateRef.current, {
        scale: 2,
        useCORS: true,
      });

      const imgData = canvas.toDataURL("image/png");

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4",
      });

      pdf.addImage(imgData, "PNG", 0, 0, 297, 210);

      pdf.save(
        `${certificate.studentName || "Student"}-Certificate.pdf`
      );
    } catch (error) {
      console.error("PDF download failed:", error);
      alert("Unable to download certificate. Please try again.");
    } finally {
      setDownloading(false);
    }
  }

  if (loading) {
    return (
      <div className="text-center py-20">
        Loading Certificate...
      </div>
    );
  }

  if (!certificate) {
    return (
      <div className="text-center py-20">
        Certificate not found.
      </div>
    );
  }

  return (
    <div className="p-4">
      <div className="flex justify-end max-w-[1120px] mx-auto mb-4">
        <button
          onClick={downloadPDF}
          disabled={downloading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-8 py-4 rounded-lg shadow"
        >
          {downloading ? "Preparing PDF..." : "Download PDF"}
        </button>
      </div>

      <div
        ref={certificateRef}
        className="w-full max-w-[1120px] min-h-[790px] mx-auto bg-white relative overflow-hidden shadow-2xl"
      >
        {/* Gold Border */}
        <div className="absolute inset-6 border-[12px] border-yellow-500 rounded-xl pointer-events-none" />
        <div className="absolute inset-12 border-2 border-yellow-300 rounded-lg pointer-events-none" />

        {/* Watermark */}
        <img
          src="/logo.png"
          alt=""
          className="absolute opacity-5 w-[450px] left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        />

        <div className="relative z-10 p-16">
          <div className="flex justify-between">
            <img
              src="/logo.png"
              alt="Future Learn Academy"
              className="w-28"
            />

            <div className="text-right">
              <h2 className="font-bold">Certificate No</h2>
              {certificate.certificateNo}
            </div>
          </div>

          <h1 className="text-center text-6xl font-serif font-bold text-yellow-700 mt-8">
            Certificate
          </h1>

          <h2 className="text-center text-3xl tracking-[12px]">
            OF ACHIEVEMENT
          </h2>

          <p className="text-center mt-12 text-xl">
            This is proudly awarded to
          </p>

          <h2 className="text-center text-5xl font-bold text-blue-700 mt-8">
            {certificate.studentName}
          </h2>

          <p className="text-center text-2xl mt-10">
            for successfully completing
          </p>

          <h3 className="text-center text-4xl font-bold mt-5 text-green-700">
            {certificate.courseName}
          </h3>

          <p className="text-center mt-8 text-xl">
            Final Percentage
          </p>

          <h2 className="text-center text-5xl font-bold mt-4">
            {certificate.percentage}%
          </h2>

          <div className="grid grid-cols-3 items-end mt-20">
            <div className="text-center">
              <img
                src="/signature.png"
                alt="Instructor signature"
                className="h-16 mx-auto"
              />
              <div className="border-t mt-3 pt-2">
                Instructor
              </div>
            </div>

            <div className="flex justify-center">
              <QRCode
                value={
                  typeof window !== "undefined"
                    ? `${window.location.origin}/verify/${certificate.verificationCode}`
                    : certificate.verificationCode || ""
                }
                size={120}
              />
            </div>

            <div className="text-center">
              <img
                src="/director-sign.png"
                alt="Director signature"
                className="h-16 mx-auto"
              />
              <div className="border-t mt-3 pt-2">
                Director
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
