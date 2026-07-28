"use client";

import { Button } from "@/components/ui/button";
import { useRef, useEffect, useState } from "react";

interface CertificateGeneratorProps {
  name: string;
  institution: string;
  photo?: string;
  onBack: () => void;
  onDownload: (dataUrl: string, fileName: string) => void;
  onShare: (dataUrl: string, name: string) => void;
}

export function CertificateGenerator({
  name,
  institution,
  photo,
  onBack,
  onDownload,
  onShare,
}: CertificateGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [certificateDataUrl, setCertificateDataUrl] = useState<string>("");

  useEffect(() => {
    const generateCertificate = async () => {
      if (!canvasRef.current) return;

      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Set canvas size to match certificate aspect ratio (landscape)
      const width = 1200;
      const height = 800;
      canvas.width = width;
      canvas.height = height;

      // Create an image object for the template
      const img = new window.Image();
      img.crossOrigin = "anonymous";

      img.onload = () => {
        ctx.drawImage(img, 0, 0, width, height);

        // Draw name
        ctx.font = "bold 48px Georgia, serif";
        ctx.fillStyle = "#2d5016";
        ctx.textAlign = "center";
        ctx.fillText(name, width / 2, height / 2.0);

        // Draw institution (Moved up one row to height / 1.65)
        ctx.font = "32px Georgia, serif";
        ctx.fillStyle = "#2d5016";
        ctx.fillText(institution, width / 2, height / 1.65);
        // Draw photo if provided
        if (photo) {
          const photoImg = new window.Image();
          photoImg.crossOrigin = "anonymous";

          photoImg.onload = () => {
            const photoSize = 120;
            const photoX = 80;
            const photoY = height - 200;

            ctx.save();
            ctx.beginPath();
            ctx.arc(
              photoX + photoSize / 2,
              photoY + photoSize / 2,
              photoSize / 2,
              0,
              Math.PI * 2
            );
            ctx.clip();
            ctx.drawImage(photoImg, photoX, photoY, photoSize, photoSize);
            ctx.restore();

            const dataUrl = canvas.toDataURL("image/png");
            setCertificateDataUrl(dataUrl);
            setIsLoading(false);
          };

          photoImg.onerror = () => {
            const dataUrl = canvas.toDataURL("image/png");
            setCertificateDataUrl(dataUrl);
            setIsLoading(false);
          };

          photoImg.src = photo;
        } else {
          const dataUrl = canvas.toDataURL("image/png");
          setCertificateDataUrl(dataUrl);
          setIsLoading(false);
        }
      };

      img.onerror = () => {
        console.error("[v0] Failed to load certificate template");
        setIsLoading(false);
      };

      img.src = "/certificate-template.png";
    };

    generateCertificate();
  }, [name, institution, photo]);

  const handleDownload = () => {
    if (certificateDataUrl) {
      onDownload(certificateDataUrl, `${name}-Terranova26-Certificate.png`);
    }
  };

  const handleShare = () => {
    if (certificateDataUrl) {
      onShare(certificateDataUrl, name);
    }
  };

  const handleAddToProfile = () => {
    const issueDate = new Date();
    const month = issueDate.getMonth() + 1;
    const year = issueDate.getFullYear();
    const profileUrl = `https://www.linkedin.com/profile/add?startTask=CERTIFICATION_NAME&name=${encodeURIComponent(
      "Terranova 26 SDG Pledge Certificate"
    )}&organizationName=${encodeURIComponent(
      "srmorg"
    )}&issueMonth=${month}&issueYear=${year}`;
    window.open(profileUrl, "_blank");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-8 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Your Certificate of Achievement
          </h1>
          <p className="text-gray-600">
            Congratulations on taking the Terranova 26 Pledge!
          </p>
        </div>

        {isLoading && (
          <div className="flex items-center justify-center p-8 bg-white rounded-xl shadow">
            <div className="text-center">
              <div className="animate-spin w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full mx-auto mb-4" />
              <p className="text-gray-600">Generating your certificate...</p>
            </div>
          </div>
        )}

        {certificateDataUrl && (
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <img
              src={certificateDataUrl}
              alt="Your Certificate"
              className="w-full h-auto"
            />
          </div>
        )}

        <canvas ref={canvasRef} className="hidden" />

        <div className="flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
          <Button
            onClick={handleDownload}
            disabled={isLoading}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 disabled:opacity-50"
          >
            Download Certificate
          </Button>
          <Button
            onClick={handleShare}
            disabled={isLoading}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 disabled:opacity-50"
          >
            Share Certificate
          </Button>
          <Button
            onClick={handleAddToProfile}
            disabled={isLoading}
            className="bg-sky-700 hover:bg-sky-800 text-white px-6 py-3 disabled:opacity-50"
          >
            Add to LinkedIn Profile
          </Button>
          <Button
            onClick={onBack}
            variant="outline"
            className="px-6 py-3"
          >
            Back
          </Button>
        </div>
      </div>
    </div>
  );
}
