"use client";

import { useState } from "react";
import * as z from "zod";
import { predictToxicity, type PredictToxicityOutput } from "@/ai/flows/predict-toxicity";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";
import { Bot } from "lucide-react";
import { CommentForm, formSchema } from "@/components/app/comment-form";
import { ResultsDisplay } from "@/components/app/results-display";
import { AboutSection } from "@/components/app/about-section";

export default function ToxicityTerminatorPage() {
  const [results, setResults] = useState<PredictToxicityOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  async function handleFormSubmit(data: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResults(null);
    try {
      const prediction = await predictToxicity({ comment: data.comment });
      setResults(prediction);
    } catch (error) {
      console.error("Error predicting toxicity:", error);
      toast({
        title: "Error",
        description: "Failed to analyze the comment. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto flex max-w-4xl flex-col items-center p-4 py-8 md:p-8">
        <header className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center justify-center rounded-full bg-primary/10 p-3">
            <Bot className="h-8 w-8 text-primary" />
          </div>
          <h1 className="font-headline text-4xl font-bold tracking-tight md:text-5xl">
            Toxicity Terminator
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Analyze comments for toxic content using AI. Enter a comment below to see a breakdown of its potential toxicity.
          </p>
        </header>

        <Card className="w-full shadow-lg">
          <CommentForm onFormSubmit={handleFormSubmit} isLoading={isLoading} />
        </Card>
        
        <ResultsDisplay results={results} isLoading={isLoading} />
        
        <AboutSection />
      </main>
    </div>
  );
}
