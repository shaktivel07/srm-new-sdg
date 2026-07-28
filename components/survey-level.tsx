"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { surveyLevels } from "@/lib/survey-data";

interface SurveyLevelProps {
  currentLevel: number;
  selectedActions: { [levelId: number]: string[] };
  onActionToggle: (levelId: number, action: string) => void;
  onNext: () => void;
  onPrevious: () => void;
}

export function SurveyLevel({
  currentLevel,
  selectedActions,
  onActionToggle,
  onNext,
  onPrevious,
}: SurveyLevelProps) {
  const level = surveyLevels[currentLevel - 1];
  const isLastLevel = currentLevel === surveyLevels.length;
  const isFirstLevel = currentLevel === 1;

  if (!level) return null;

  const levelSelectedActions = selectedActions[level.id] || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50 py-8 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Progress */}
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold text-gray-600">
            Level {currentLevel} of {surveyLevels.length}
          </div>
          <div className="flex gap-2">
            {surveyLevels.map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-8 rounded-full transition-all ${idx < currentLevel ? "bg-blue-600" : "bg-gray-300"
                  }`}
              />
            ))}
          </div>
        </div>

        {/* Level Header */}
        <div className={`rounded-xl shadow-lg p-8 bg-gradient-to-r ${level.color} border border-black`}>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
            {level.title}
          </h2>
          <p className="text-white/90 text-lg mb-4">{level.subtitle}</p>
          <p className="text-white/80">{level.description}</p>
        </div>

        {/* Actions Selection */}
        <div className="bg-white rounded-xl shadow-lg p-8 space-y-4 border border-black">
          {level.actions.map((action, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-100 transition-colors border border-black bg-white"
            >
              <Checkbox
                id={`action-${idx}`}
                checked={levelSelectedActions.includes(action)}
                onCheckedChange={() => onActionToggle(level.id, action)}
                className="mt-1 h-5 w-5 border border-black"
              />
              <label
                htmlFor={`action-${idx}`}
                className="flex-1 cursor-pointer text-black font-medium leading-relaxed"
              >
                {action}
              </label>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-4 justify-between">
          <Button
            onClick={onPrevious}
            disabled={isFirstLevel}
            variant="outline"
            className="px-6 py-2 border border-black text-white"
          >
            Previous
          </Button>
          <Button
            onClick={onNext}
            className={`px-6 py-2 border border-black ${isLastLevel
                ? "bg-green-600 hover:bg-green-700 text-white"
                : "bg-blue-600 hover:bg-blue-700 text-white"
              }`}
          >
            {isLastLevel ? "Review & Generate Certificate" : "Next Level"}
          </Button>
        </div>
      </div>
    </div>
  );
}
