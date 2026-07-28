import { writeFile, readFile, mkdir } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

interface SurveyResponse {
  name: string;
  institution: string;
  photo: string;
  selectedActions: { [levelId: number]: string[] };
  timestamp: string;
}

export async function POST(request: Request) {
  try {
    const data: SurveyResponse = await request.json();

    // Define the CSV file path in the project root
    const csvPath = join(process.cwd(), "public", "terranova26-responses.csv");
    const csvDir = join(process.cwd(), "public");

    // Ensure the public directory exists
    if (!existsSync(csvDir)) {
      await mkdir(csvDir, { recursive: true });
    }

    // Prepare CSV row
    const totalActions = Object.values(data.selectedActions).flat().length;
    const level1Count = data.selectedActions[1]?.length || 0;
    const level2Count = data.selectedActions[2]?.length || 0;
    const level3Count = data.selectedActions[3]?.length || 0;
    const level4Count = data.selectedActions[4]?.length || 0;

    const row = [
      `"${data.name.replace(/"/g, '""')}"`,
      `"${data.institution.replace(/"/g, '""')}"`,
      data.photo,
      level1Count,
      level2Count,
      level3Count,
      level4Count,
      totalActions,
      `"${data.timestamp}"`,
    ].join(",");

    // Check if file exists and has content
    let csvContent = "";
    if (existsSync(csvPath)) {
      csvContent = await readFile(csvPath, "utf-8");
    } else {
      // Add header row if file doesn't exist
      csvContent =
        "Name,Institution,Photo Attached,Level 1 Actions Count,Level 2 Actions Count,Level 3 Actions Count,Level 4 Actions Count,Total Actions,Timestamp\n";
    }

    // Append new row
    csvContent += row + "\n";

    // Write to file
    await writeFile(csvPath, csvContent, "utf-8");

    return Response.json(
      { success: true, message: "Response saved successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[v0] Error saving response:", error);
    return Response.json(
      { success: false, error: "Failed to save response" },
      { status: 500 }
    );
  }
}
