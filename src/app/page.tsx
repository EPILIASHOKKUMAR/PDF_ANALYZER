"use client";

import { useState } from "react";
import PdfUpload from "@/components/pdf-upload";
import Dashboard from "@/components/dashboard";
import { getPdfAnalysis } from "./actions";
import { useToast } from "@/hooks/use-toast";

export type AnalysisResult = {
  sections: number;
  tables: number;
  diagrams: number;
  flowcharts: number;
  fileName: string;
};

export default function Home() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleAnalysis = async (formData: FormData) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await getPdfAnalysis(formData);
      setAnalysis(result);
    } catch (e: any) {
      const errorMessage = e.message || "Could not analyze the PDF. Please try again.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4 md:p-8 transition-colors duration-300">
      <div className="w-full max-w-6xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground font-headline">
            PDF Analyzer
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Upload a PDF to instantly analyze its structure and content.
          </p>
        </header>

        <div className="w-full">
          {!analysis ? (
            <PdfUpload onAnalyze={handleAnalysis} isLoading={isLoading} error={error} />
          ) : (
            <Dashboard analysis={analysis} onReset={handleReset} />
          )}
        </div>
      </div>
       <footer className="mt-16 text-center text-muted-foreground text-sm">
        <p>Built with Next.js, Tailwind CSS, and Genkit AI.</p>
        <p>A modern interface for intelligent document analysis.</p>
      </footer>
    </main>
  );
}
