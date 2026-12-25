"use client";

export default function DownloadCertificate() {

  function downloadCertificate() {

    const printContents =
      document.getElementById("certificate")?.innerHTML;

    if (!printContents) return;

    const win = window.open("", "", "width=1200,height=800");

    if (!win) return;

    win.document.write(`
      <html>
      <head>
        <title>Certificate</title>

        <style>

          body{
            margin:40px;
            font-family:Arial;
            background:white;
          }

          #certificate{

            width:100%;

          }

        </style>

      </head>

      <body>

      <div id="certificate">

      ${printContents}

      </div>

      </body>

      </html>
    `);

    win.document.close();

    win.focus();

    win.print();

    win.close();
  }

  return (

    <button

      onClick={downloadCertificate}

      className="bg-green-600 text-white px-8 py-4 rounded-lg"

    >

      Download Certificate

    </button>

  );
}