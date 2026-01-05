"use client";

export default function DownloadPdfButton() {
  const handleClick = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <button type="button" className="download" onClick={handleClick}>
      Download PDF
    </button>
  );
}
