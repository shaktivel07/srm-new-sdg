"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";

interface LandingPageProps {
  onStart: () => void;
}

export function LandingPage({ onStart }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-green-50 flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl text-center space-y-8">
        {/* Logo and Header */}
        <div className="space-y-4">
          <div className="flex justify-center">
            <Image
              src="/terranova-logo.png"
              alt="Terranova 26 Logo"
              width={250}
              height={100}
              className="h-auto w-auto"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-green-600 to-amber-600 bg-clip-text text-transparent">
            Terranova 26
          </h1>
          <p className="text-xl font-semibold text-gray-700">
            Sustainability Day Celebration
          </p>
          <p className="text-lg text-gray-600">
            One Planet. One Community. One Future.
          </p>
        </div>

        {/* Call to Action */}
        <div className="space-y-6 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-black">
            <h2 className="text-2xl font-bold text-black mb-4">
              Ready to make a difference?
            </h2>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Take the Terranova 26 Pledge and commit to sustainable actions across 4 levels
              — from your couch to your campus. No grades, no judgment. Just real commitments
              to real change.
            </p>
            <p className="text-sm text-gray-600 mb-6">
              After completing the survey, you&apos;ll receive a personalized certificate to
              share your commitment with the world.
            </p>
            <Button
              onClick={onStart}
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 text-lg font-bold rounded-lg shadow-lg border border-black"
            >
              Click to Start
            </Button>
          </div>
        </div>

        {/* Four Levels Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 py-8">
          <div className="bg-white rounded-lg shadow p-4 border border-black border-l-4 border-l-blue-500">
            <h3 className="font-bold text-blue-600 mb-1">Level 1</h3>
            <p className="text-sm text-black">Sofa Superstar</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border border-black border-l-4 border-l-green-500">
            <h3 className="font-bold text-green-600 mb-1">Level 2</h3>
            <p className="text-sm text-black">Hostel / Household Hero</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border border-black border-l-4 border-l-amber-500">
            <h3 className="font-bold text-amber-600 mb-1">Level 3</h3>
            <p className="text-sm text-black">Neighbourhood Nice Guy</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4 border border-black border-l-4 border-l-red-500">
            <h3 className="font-bold text-red-600 mb-1">Level 4</h3>
            <p className="text-sm text-black">Exceptional Student</p>
          </div>
        </div>

        {/* Admin Link */}
        <div className="pt-4 text-center">
          <a
            href="/admin"
            className="text-xs text-gray-400 hover:text-gray-600 underline"
          >
            Admin
          </a>
        </div>
      </div>
    </div>
  );
}
