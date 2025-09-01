"use client";

import { useState } from "react";
import PdfUpload from "@/components/pdf-upload";
import Dashboard from "@/components/dashboard";
import { getPdfAnalysis } from "./actions";
import { useToast } from "@/hooks/use-toast";
import { Sparkles } from "lucide-react";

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
    <main className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-background p-4 md:p-8 transition-colors duration-300">
       <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
      <div className="w-full max-w-6xl z-10">
        <header className="mb-8 text-center animate-in fade-in slide-in-from-top-4 duration-1000">
           <div className="inline-block rounded-full bg-primary/10 p-3 mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground font-headline tracking-tight">
            Intelligent PDF Analyzer
          </h1>
          <p className="mt-3 text-lg text-muted-foreground max-w-2xl mx-auto">
            Upload a PDF and let AI instantly analyze its structure, content, and complexity.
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
       <footer className="mt-16 text-center text-muted-foreground text-sm z-10">
        <p>Built with Next.js, Tailwind CSS, and Genkit AI.</p>
      </footer>
    </main>
  );
}
