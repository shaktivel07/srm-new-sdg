import { readFile } from "fs/promises";
import { join } from "path";
import { existsSync } from "fs";

export async function GET() {
  try {
    const csvPath = join(process.cwd(), "public", "terranova26-responses.csv");

    // Check if file exists
    if (!existsSync(csvPath)) {
      return new Response("No responses yet", { status: 404 });
    }

    // Read the CSV file
    const csvContent = await readFile(csvPath, "utf-8");

    // Return as downloadable file
    return new Response(csvContent, {
      status: 200,
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": `attachment; filename="terranova26-responses.csv"`,
      },
    });
  } catch (error) {
    console.error("[v0] Error downloading CSV:", error);
    return new Response("Failed to download CSV", { status: 500 });
  }
}
