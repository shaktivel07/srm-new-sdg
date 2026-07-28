"use client";

import { useState } from "react";
import { LandingPage } from "./landing-page";
import { SurveyLevel } from "./survey-level";
import { UserDetailsForm } from "./user-details-form";
import { CertificateGenerator } from "./certificate-generator";
import { surveyLevels, SurveyResponse } from "@/lib/survey-data";

type AppState = "landing" | "survey" | "details" | "certificate";

export function SurveyApp() {
  const [appState, setAppState] = useState<AppState>("landing");
  const [currentLevel, setCurrentLevel] = useState(1);
  const [selectedActions, setSelectedActions] = useState<{ [levelId: number]: string[] }>({});
  const [userDetails, setUserDetails] = useState<{
    name: string;
    institution: string;
    photo?: string;
  } | null>(null);

  const handleStart = () => {
    setAppState("survey");
    setCurrentLevel(1);
  };

  const handleActionToggle = (levelId: number, action: string) => {
    setSelectedActions((prev) => {
      const levelActions = prev[levelId] || [];
      const isSelected = levelActions.includes(action);
      return {
        ...prev,
        [levelId]: isSelected
          ? levelActions.filter((a) => a !== action)
          : [...levelActions, action],
      };
    });
  };

  const handleNextLevel = () => {
    if (currentLevel < surveyLevels.length) {
      setCurrentLevel(currentLevel + 1);
    } else {
      // All levels completed, move to details form
      setAppState("details");
    }
  };

  const handlePreviousLevel = () => {
    if (currentLevel > 1) {
      setCurrentLevel(currentLevel - 1);
    }
  };

  const handleDetailsSubmit = (name: string, institution: string, photo?: string) => {
    setUserDetails({ name, institution, photo });
    saveResponseToLocalFile(name, institution, photo);
    setAppState("certificate");
  };

  const handleDownloadCertificate = (dataUrl: string, fileName: string) => {
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = fileName;
    link.click();
  };

  const handleShareLinkedIn = async (dataUrl: string, userName: string) => {
    // Create message for LinkedIn
    const message = `I've taken the Terranova 26 Pledge! 🌍

I'm committed to sustainable development across all levels - from the couch to campus. Join me in making a real difference for our planet and community.

${userDetails?.institution ? `${userDetails.institution} | ` : ""}One Planet. One Community. One Future.

#Terranova26 #SustainableDevelopment #SDGs #GreenCampus`;

    // Generate public share page URL for LinkedIn OpenGraph auto-card preview
    const baseUrl = typeof window !== "undefined" ? window.location.origin : "";
    const sharePageUrl = `${baseUrl}/share?name=${encodeURIComponent(
      userName
    )}&institution=${encodeURIComponent(userDetails?.institution || "")}`;

    // 1. Try Native Web Share API (Attaches image file & text directly into LinkedIn on mobile/supporting browsers)
    if (typeof navigator !== "undefined" && navigator.canShare) {
      try {
        const response = await fetch(dataUrl);
        const blob = await response.blob();
        const file = new File([blob], `${userName}-Terranova26-Certificate.png`, {
          type: "image/png",
        });

        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: `${userName}'s Terranova 26 Certificate`,
            text: message,
            files: [file],
          });
          return;
        }
      } catch (err) {
        console.log("Web share bypassed or canceled", err);
      }
    }

    // 2. Desktop Strategy:
    // Automatically trigger image download so the file is ready in user's Downloads folder
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = `${userName}-Terranova26-Certificate.png`;
    link.click();

    // Copy text to clipboard
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(message).catch(() => {});
    }

    // Open LinkedIn Share Intent with OpenGraph certificate preview card (works live when deployed)
    // and fallback to active post creator with pre-filled text
    const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
      sharePageUrl
    )}`;
    window.open(linkedInShareUrl, "_blank");

    // Also open pre-filled text composer in feed if user prefers posting text update directly
    setTimeout(() => {
      const feedUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(
        message
      )}`;
      window.open(feedUrl, "_blank");
    }, 500);
  };

  const saveResponseToLocalFile = async (
    name: string,
    institution: string,
    photo?: string
  ) => {
    const response: SurveyResponse = {
      name,
      institution,
      photo: photo ? "Yes" : "No",
      selectedActions,
      timestamp: new Date().toISOString(),
    };

    // Send data to API to save as local CSV file
    try {
      await fetch("/api/save-response", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(response),
      });
    } catch (error) {
      console.error("[v0] Error saving response:", error);
    }
  };

  const handleBackFromCertificate = () => {
    setAppState("landing");
    setCurrentLevel(1);
    setSelectedActions({});
    setUserDetails(null);
  };

  const handleBackFromDetails = () => {
    setAppState("survey");
  };

  return (
    <div>
      {appState === "landing" && <LandingPage onStart={handleStart} />}
      {appState === "survey" && (
        <SurveyLevel
          currentLevel={currentLevel}
          selectedActions={selectedActions}
          onActionToggle={handleActionToggle}
          onNext={handleNextLevel}
          onPrevious={handlePreviousLevel}
        />
      )}
      {appState === "details" && (
        <UserDetailsForm
          onSubmit={handleDetailsSubmit}
          onBack={handleBackFromDetails}
        />
      )}
      {appState === "certificate" && userDetails && (
        <CertificateGenerator
          name={userDetails.name}
          institution={userDetails.institution}
          photo={userDetails.photo}
          onBack={handleBackFromCertificate}
          onDownload={handleDownloadCertificate}
          onShare={handleShareLinkedIn}
        />
      )}
    </div>
  );
}
