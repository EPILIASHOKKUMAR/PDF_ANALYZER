"use client";

import type { AnalysisResult } from "@/app/page";
import StatCard from "./stat-card";
import AnalysisChart from "./analysis-chart";
import { Button } from "@/components/ui/button";
import { Download, RefreshCw, BookText, Table2, Share2, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

interface DashboardProps {
  analysis: AnalysisResult;
  onReset: () => void;
}

export default function Dashboard({ analysis, onReset }: DashboardProps) {
  const downloadJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(analysis, null, 2)
    )}`;
    const link = document.createElement("a");
    link.href = jsonString;
    link.download = `${analysis.fileName.replace('.pdf', '')}_analysis.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full animate-in fade-in duration-1000 slide-in-from-bottom-5">
       <Card className="w-full bg-card/80 backdrop-blur-sm p-6 md:p-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-2xl font-bold text-foreground truncate text-center md:text-left" title={analysis.fileName}>
            Analysis for: <span className="text-primary">{analysis.fileName}</span>
          </h2>
          <div className="flex gap-2 flex-shrink-0">
            <Button variant="outline" onClick={downloadJson}>
              <Download className="mr-2 h-4 w-4" />
              JSON
            </Button>
            <Button onClick={onReset} className="bg-primary hover:bg-primary/90 font-semibold">
              <RefreshCw className="mr-2 h-4 w-4" />
              Analyze Another
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6">
          <StatCard title="Sections" value={analysis.sections} icon={<BookText />} />
          <StatCard title="Tables" value={analysis.tables} icon={<Table2 />} />
          <StatCard title="Diagrams" value={analysis.diagrams} icon={<ImageIcon />} />
          <StatCard title="Flowcharts" value={analysis.flowcharts} icon={<Share2 />} />
        </div>

        <div className="w-full">
          <AnalysisChart data={analysis} />
        </div>
      </Card>
    </div>
  );
}
