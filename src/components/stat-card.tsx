"use client";

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
}

export default function StatCard({ title, value, icon }: StatCardProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let animationFrameId: number;
    const startTimestamp = performance.now();
    const duration = 1200; // slightly faster
    const startValue = 0;

    if (value === 0) {
      setCount(0);
      return;
    }

    const animateCount = (timestamp: number) => {
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutQuint
      const easedProgress = 1 - Math.pow(1 - progress, 5);

      setCount(Math.floor(easedProgress * (value - startValue) + startValue));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animateCount);
      } else {
        setCount(value);
      }
    };

    animationFrameId = requestAnimationFrame(animateCount);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value]);

  return (
    <Card className="transition-all duration-300 hover:shadow-xl hover:-translate-y-1 bg-background/50 hover:bg-background">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold text-foreground">{count}</div>
      </CardContent>
    </Card>
  );
}
