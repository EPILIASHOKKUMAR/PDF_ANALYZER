'use server';

import {ai} from '@/ai/genkit';
import {z} from 'zod';

const PdfAnalysisInputSchema = z.object({
  pdfDataUri: z
    .string()
    .describe(
      "A PDF file, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  fileName: z.string().describe('The name of the PDF file.'),
});

const PdfAnalysisOutputSchema = z.object({
  sections: z.number().describe('The total number of sections in the document.'),
  tables: z.number().describe('The total number of tables in the document.'),
  diagrams: z.number().describe('The total number of diagrams or images in the document.'),
  flowcharts: z.number().describe('The total number of flowcharts in the document.'),
  fileName: z.string().describe('The original filename of the PDF.'),
});

const pdfAnalysisPrompt = ai.definePrompt({
  name: 'pdfAnalysisPrompt',
  input: {schema: PdfAnalysisInputSchema},
  output: {schema: PdfAnalysisOutputSchema},
  prompt: `Analyze the following PDF document and count the number of sections, tables, diagrams, and flowcharts.

- Sections are usually denoted by headings or titles.
- Tables are structured data in rows and columns.
- Diagrams are any kind of illustrative graphics, charts (bar, line, etc.), or images.
- Flowcharts are specific diagrams that show steps in a process, usually with arrows and specific shapes.

Your response must be in the requested JSON format with the exact counts.

Document to analyze: {{media url=pdfDataUri}}`,
});

export const analyzePdfFlow = ai.defineFlow(
  {
    name: 'analyzePdfFlow',
    inputSchema: z.any(), // FormData is complex to represent in Zod
    outputSchema: PdfAnalysisOutputSchema,
  },
  async (formData: FormData) => {
    const file = formData.get('pdfFile') as File;
    if (!file) {
      throw new Error('No file provided');
    }

    const buffer = await file.arrayBuffer();
    const pdfDataUri = `data:application/pdf;base64,${Buffer.from(
      buffer
    ).toString('base64')}`;

    const {output} = await pdfAnalysisPrompt({
      pdfDataUri,
      fileName: file.name,
    });

    return output!;
  }
);
