"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { AnalysisResult } from "@/app/page";

interface AnalysisChartProps {
  data: AnalysisResult;
}

const chartConfig = {
  sections: { label: "Sections", color: "hsl(var(--chart-1))" },
  tables: { label: "Tables", color: "hsl(var(--chart-2))" },
  diagrams: { label: "Diagrams", color: "hsl(var(--chart-3))" },
  flowcharts: { label: "Flowcharts", color: "hsl(var(--chart-4))" },
} satisfies ChartConfig;

export default function AnalysisChart({ data }: AnalysisChartProps) {
  const chartData = [
    { name: "sections", value: data.sections, fill: "var(--color-sections)" },
    { name: "tables", value: data.tables, fill: "var(--color-tables)" },
    { name: "diagrams", value: data.diagrams, fill: "var(--color-diagrams)" },
    { name: "flowcharts", value: data.flowcharts, fill: "var(--color-flowcharts)" },
  ].filter(item => item.value > 0);

  const total = chartData.reduce((acc, curr) => acc + curr.value, 0);

  if (total === 0) {
    return (
       <Card className="flex flex-col h-96">
        <CardHeader>
          <CardTitle>Content Distribution</CardTitle>
          <CardDescription>A visual breakdown of the document's content.</CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">No analyzable content found to display in the chart.</p>
        </CardContent>
       </Card>
    )
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle>Content Distribution</CardTitle>
        <CardDescription>A visual breakdown of the document's content.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[350px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={60}
              strokeWidth={5}
              labelLine={false}
              label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                 const RADIAN = Math.PI / 180;
                 const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                 const x = cx + radius * Math.cos(-midAngle * RADIAN);
                 const y = cy + radius * Math.sin(-midAngle * RADIAN);
                 return (
                   (percent*100) > 5 ? 
                   <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
                     {`${(percent * 100).toFixed(0)}%`}
                   </text>
                   : null
                 );
              }}
            >
                {chartData.map((entry) => (
                    <Cell key={`cell-${entry.name}`} fill={entry.fill} />
                ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent nameKey="name" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
