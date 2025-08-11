"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function AboutSection() {
    return (
        <div className="mt-12 w-full max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>About The Model</AccordionTrigger>
              <AccordionContent className="space-y-2 text-muted-foreground">
                <p>This tool uses a fine-tuned <code className="font-mono rounded bg-muted px-1 py-0.5 text-muted-foreground">roberta-base</code> model to predict the likelihood of a comment belonging to several toxicity categories.</p>
                <p>The model was trained on the <code className="font-mono rounded bg-muted px-1 py-0.5 text-muted-foreground">jigsaw_toxicity_pred</code> dataset, which contains a large number of comments from online discussions that have been labeled by human raters for toxic behavior.</p>
                <p><strong>Disclaimer:</strong> AI-based toxicity detection is not perfect and may produce errors. The predictions should be used as a guideline and not as a definitive judgment.</p>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>License Information</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                <p>The underlying model and this application are provided for demonstration purposes. Please consult the licenses of the model and dataset for usage restrictions.</p>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
    );
}
