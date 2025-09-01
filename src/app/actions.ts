"use server";

import { analyzePdfFlow } from "@/ai/flows/analyzePdf";
import { z } from "zod";

// We can't use `File` in the server action schema because it's not serializable
// from the client to the server. We will receive a FormData object instead.
// The validation will be done inside the action.
// The Zod schema is still useful for type inference and documentation.
const FileSchema = z.instanceof(File).refine(file => file.size > 0, "File cannot be empty.").refine(file => file.type === "application/pdf", "File must be a PDF.");

export async function getPdfAnalysis(formData: FormData) {
  const file = formData.get("pdfFile");

  const validation = FileSchema.safeParse(file);
  if (!validation.success) {
      throw new Error(validation.error.errors[0].message);
  }

  try {
    const result = await analyzePdfFlow(formData);
    return result;
  } catch (error) {
    console.error("Error during PDF analysis:", error);
    throw new Error("Failed to analyze PDF on the server.");
  }
}
