"use client";

import type { ComponentType } from "react";
import type { PredictToxicityOutput } from "@/ai/flows/predict-toxicity";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { ShieldAlert, ShieldX, Annoyed, Siren, ThumbsDown, UserX } from "lucide-react";
import type { LucideProps } from "lucide-react";

type ToxicityLabel = keyof PredictToxicityOutput["toxicityPredictions"];

const toxicityLabels: Record<ToxicityLabel, { label: string; icon: ComponentType<LucideProps>; description: string }> = {
  toxic: { label: "Toxic", icon: ShieldAlert, description: "Rude, disrespectful, or unreasonable comment." },
  severe_toxic: { label: "Severe Toxic", icon: ShieldX, description: "Very hateful, aggressive, or disrespectful." },
  obscene: { label: "Obscene", icon: Annoyed, description: "Obscene or profane language." },
  threat: { label: "Threat", icon: Siren, description: "A credible threat of violence." },
  insult: { label: "Insult", icon: ThumbsDown, description: "Insulting or negative comment to another person." },
  identity_hate: { label: "Identity Hate", icon: UserX, description: "Hate comment targeting someone's identity." },
};

const getProgressColor = (score: number) => {
  if (score > 0.75) return "bg-red-500";
  if (score > 0.5) return "bg-orange-400";
  if (score > 0.25) return "bg-yellow-400";
  return "bg-green-500";
};

// Hidden classes to ensure Tailwind's JIT compiler includes them
// bg-red-500 bg-orange-400 bg-yellow-400 bg-green-500

type ResultsDisplayProps = {
  results: PredictToxicityOutput | null;
  isLoading: boolean;
};

export function ResultsDisplay({ results, isLoading }: ResultsDisplayProps) {
  if (isLoading) {
    return (
      <Card className="mt-8 w-full shadow-lg">
        <CardHeader>
          <CardTitle>Analysis Results</CardTitle>
          <CardDescription>The model is processing your request...</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 pt-2">
          {Object.keys(toxicityLabels).map((key) => (
            <div key={key} className="flex items-center space-x-4">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="flex-1 space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-full" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!results) {
    return null;
  }

  return (
    <Card className="mt-8 w-full shadow-lg">
      <CardHeader>
        <CardTitle>Analysis Results</CardTitle>
        <CardDescription>Probabilities for each toxicity category.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {Object.entries(results.toxicityPredictions)
          .sort(([, a], [, b]) => b - a)
          .map(([key, score]) => {
            const labelInfo = toxicityLabels[key as ToxicityLabel];
            if (!labelInfo) return null;
            const Icon = labelInfo.icon;

            return (
              <div key={key} className="flex flex-col rounded-lg border p-4 transition-colors hover:bg-card-foreground/5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center space-x-3">
                    <Icon className="h-6 w-6 flex-shrink-0 text-muted-foreground" />
                    <div className="flex-grow">
                      <span className="font-medium">{labelInfo.label}</span>
                      <p className="text-sm text-muted-foreground">{labelInfo.description}</p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-semibold text-right">
                    {(score * 100).toFixed(2)}%
                  </span>
                </div>
                <div className="mt-3">
                  <Progress value={score * 100} indicatorClassName={getProgressColor(score)} />
                </div>
              </div>
            );
          })}
      </CardContent>
    </Card>
  );
}
