'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateMarketingCampaignContent, GenerateMarketingCampaignContentInput } from '@/ai/flows/generate-marketing-campaign-content';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BotMessageSquare, Loader2, Sparkles } from 'lucide-react';

const formSchema = z.object({
  customerSegment: z.string().min(1, 'Customer segment is required.'),
  campaignType: z.enum(['email', 'whatsapp', 'meta']),
  productName: z.string().min(1, 'Product name is required.'),
  campaignObjective: z.string().min(1, 'Campaign objective is required.'),
  keywords: z.string().min(1, 'Please provide some keywords.'),
});

export function CampaignGenerator() {
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      customerSegment: '',
      campaignType: 'email',
      productName: '',
      campaignObjective: '',
      keywords: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setGeneratedContent(null);
    try {
      const result = await generateMarketingCampaignContent(values as GenerateMarketingCampaignContentInput);
      setGeneratedContent(result.content);
    } catch (e: any) {
      setError('Failed to generate content. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <BotMessageSquare className="h-6 w-6" />
            Campaign Details
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="productName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Triphala Guggulu" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="customerSegment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Customer Segment</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Urban professionals, 25-40" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="campaignObjective"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Campaign Objective</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Drive awareness for new launch" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="campaignType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Campaign Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a campaign type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="meta">Meta (Facebook/Instagram)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., natural, detox, digestion, wellness"
                        className="resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Comma-separated keywords to guide the AI.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate Content
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="sticky top-24">
        <Card className="min-h-[400px] flex flex-col">
            <CardHeader>
            <CardTitle className="font-headline">Generated Content</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex items-center justify-center">
            {isLoading && (
                <div className="flex flex-col items-center justify-center h-full text-muted-foreground p-8 text-center">
                <Loader2 className="h-8 w-8 animate-spin mb-4" />
                <p>AI is crafting your message...</p>
                </div>
            )}
            {error && <p className="text-destructive text-center">{error}</p>}
            {generatedContent && (
                <div className="prose dark:prose-invert max-w-none text-sm whitespace-pre-wrap w-full h-full overflow-y-auto">
                {generatedContent}
                </div>
            )}
            {!isLoading && !generatedContent && !error && (
                <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground p-8">
                    <Sparkles className="h-8 w-8 mb-4"/>
                    <p>Your generated campaign content will appear here once you fill out the details and click "Generate".</p>
                </div>
            )}
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
