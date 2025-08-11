"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";

export const formSchema = z.object({
  comment: z.string().min(1, "Comment cannot be empty.").max(500, "Comment must be 500 characters or less."),
});

type CommentFormProps = {
  onFormSubmit: (data: z.infer<typeof formSchema>) => void;
  isLoading: boolean;
};

export function CommentForm({ onFormSubmit, isLoading }: CommentFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      comment: "",
    },
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onFormSubmit)}>
        <CardHeader>
          <CardTitle>Comment Analysis</CardTitle>
          <CardDescription>Enter the comment you want to analyze.</CardDescription>
        </CardHeader>
        <CardContent>
          <FormField
            control={form.control}
            name="comment"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Comment</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="e.g., I love this amazing tool! Keep up the great work."
                    className="min-h-[120px] resize-none text-base"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </CardContent>
        <CardFooter>
          <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Analyzing...
              </>
            ) : (
              "Analyze Comment"
            )}
          </Button>
        </CardFooter>
      </form>
    </Form>
  );
}
