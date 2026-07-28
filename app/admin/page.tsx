"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleDownloadCSV = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/download-csv");
      if (!response.ok) throw new Error("Failed to download");

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `terranova26-responses-${new Date().toISOString().split("T")[0]}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("[v0] Error downloading CSV:", error);
      alert("Failed to download CSV file");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-xl p-8 space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Admin Dashboard
            </h1>
            <p className="text-gray-600">
              Download survey responses data from Terranova 26 pledge submissions
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h2 className="font-semibold text-blue-900 mb-2">
              Survey Responses
            </h2>
            <p className="text-sm text-blue-800">
              The CSV file contains all user submissions including:
            </p>
            <ul className="text-sm text-blue-800 list-disc list-inside mt-2 space-y-1">
              <li>Participant name and institution</li>
              <li>Photo attachment status</li>
              <li>Number of actions selected per level</li>
              <li>Total actions and timestamp</li>
            </ul>
          </div>

          <div className="flex gap-4">
            <Button
              onClick={handleDownloadCSV}
              disabled={isLoading}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 disabled:opacity-50"
            >
              {isLoading ? "Downloading..." : "Download CSV"}
            </Button>
            <Button
              onClick={() => window.location.href = "/"}
              variant="outline"
              className="px-8 py-3"
            >
              Back to Survey
            </Button>
          </div>

          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <p className="text-sm text-gray-600">
              File location: <code className="bg-gray-200 px-2 py-1 rounded text-xs">public/terranova26-responses.csv</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
