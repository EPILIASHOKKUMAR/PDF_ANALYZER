"use client";

import { useState, useRef, type DragEvent } from "react";
import { FileUp, Loader2, X, AlertCircle, FileCheck2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

interface PdfUploadProps {
  onAnalyze: (formData: FormData) => void;
  isLoading: boolean;
  error: string | null;
}

export default function PdfUpload({ onAnalyze, isLoading, error }: PdfUploadProps) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile && selectedFile.type === "application/pdf") {
      setFile(selectedFile);
    } else if (selectedFile) {
      toast({
        variant: "destructive",
        title: "Invalid File Type",
        description: "Please upload a valid PDF file.",
      });
    }
  };

  const handleDragEnter = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    handleFileChange(droppedFile);
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      if (!file) {
        toast({
          variant: "destructive",
          title: "No File Selected",
          description: "Please select a file to analyze.",
        });
        return;
      }
      const formData = new FormData();
      formData.append("pdfFile", file);
      onAnalyze(formData);
  };

  const handleRemoveFile = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <Card className="w-full max-w-3xl mx-auto transition-all duration-500 ease-in-out shadow-lg hover:shadow-2xl animate-in fade-in-50 zoom-in-95 bg-card/80 backdrop-blur-sm">
      <CardContent className="p-6 md:p-8">
        <form ref={formRef} onSubmit={handleSubmit}>
          <div
            className={cn(
              "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-300",
              isDragging ? "border-primary bg-primary/10 scale-105" : "border-border hover:border-primary/50 hover:bg-primary/5",
              "group"
            )}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept="application/pdf"
              onChange={(e) => handleFileChange(e.target.files ? e.target.files[0] : null)}
              disabled={isLoading}
            />
            {file ? (
              <div className="text-center p-4 flex flex-col items-center">
                <FileCheck2 className="w-16 h-16 text-primary mb-4" />
                <p className="font-semibold text-foreground break-all">{file.name}</p>
                <p className="text-sm text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="mt-4 text-destructive hover:text-destructive z-10"
                  onClick={handleRemoveFile}
                >
                  <X className="w-4 h-4 mr-1" /> Remove File
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center">
                <FileUp className="w-12 h-12 text-muted-foreground transition-transform duration-300 group-hover:scale-110 group-hover:text-primary" />
                <p className="mt-4 font-semibold text-foreground">Drag & drop your PDF here</p>
                <p className="text-sm text-muted-foreground">or click to browse your files</p>
              </div>
            )}
          </div>
          
          {error && (
            <Alert variant="destructive" className="mt-4 animate-in fade-in">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Analysis Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="mt-6 flex justify-center">
            <Button
              type="submit"
              size="lg"
              className="w-full max-w-xs bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-base shadow-lg hover:shadow-primary/40 transition-shadow transform hover:-translate-y-0.5"
              disabled={!file || isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Analyzing...
                </>
              ) : (
                "Analyze PDF"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
