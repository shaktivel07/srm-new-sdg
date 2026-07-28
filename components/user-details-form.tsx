"use client";

import { Button } from "@/components/ui/button";
import { useState, useRef } from "react";
import { Upload, X } from "lucide-react";

interface UserDetailsFormProps {
  onSubmit: (name: string, institution: string, photo?: string) => void;
  onBack: () => void;
}

export function UserDetailsForm({ onSubmit, onBack }: UserDetailsFormProps) {
  const [name, setName] = useState("");
  const [institution, setInstitution] = useState("");
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPhotoPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && institution.trim()) {
      onSubmit(name, institution, photoPreview || undefined);
    }
  };

  const isFormValid = name.trim() && institution.trim();

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-6 border border-black">
          <div>
            <h1 className="text-3xl font-bold text-black mb-2">
              Before We Generate Your Certificate
            </h1>
            <p className="text-gray-700">
              Tell us a bit about yourself so we can personalize your achievement certificate.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Your Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-black rounded-lg text-black bg-white placeholder-gray-500 focus:ring-2 focus:ring-black focus:outline-none transition font-medium"
                required
              />
            </div>

            {/* Institution Input */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                College / Institution Name *
              </label>
              <input
                type="text"
                value={institution}
                onChange={(e) => setInstitution(e.target.value)}
                placeholder="Enter your college or institution name"
                className="w-full px-4 py-3 border border-black rounded-lg text-black bg-white placeholder-gray-500 focus:ring-2 focus:ring-black focus:outline-none transition font-medium"
                required
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm font-bold text-black mb-2">
                Profile Photo (Optional)
              </label>
              <div className="flex flex-col gap-4">
                {photoPreview ? (
                  <div className="relative w-32 h-32">
                    <img
                      src={photoPreview}
                      alt="Preview"
                      className="w-full h-full object-cover rounded-lg border border-black"
                    />
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-8 border border-dashed border-black rounded-lg hover:bg-gray-100 transition flex flex-col items-center justify-center gap-2 cursor-pointer bg-white text-black"
                  >
                    <Upload size={24} className="text-gray-700" />
                    <span className="text-black font-semibold">Click to upload photo</span>
                    <span className="text-sm text-gray-600">or drag and drop</span>
                  </button>
                )}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
              </div>
              <p className="text-xs text-gray-600 mt-2 font-medium">
                Your photo will appear on your certificate
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                onClick={onBack}
                variant="outline"
                className="flex-1 border border-black text-white"
              >
                Back
              </Button>
              <Button
                type="submit"
                disabled={!isFormValid}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border border-black disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Generate Certificate
              </Button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-black rounded-lg p-6">
          <h3 className="font-bold text-black mb-2">What happens next?</h3>
          <ul className="text-sm text-gray-800 space-y-1 font-medium">
            <li>✓ Your personalized certificate will be generated</li>
            <li>✓ You can download it as an image</li>
            <li>✓ Share your achievement directly on LinkedIn with one click</li>
            <li>✓ Your response will be saved locally</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
