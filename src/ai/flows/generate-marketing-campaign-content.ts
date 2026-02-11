'use server';

/**
 * @fileOverview AI agent for generating marketing campaign content.
 *
 * - generateMarketingCampaignContent - A function that generates marketing campaign content.
 * - GenerateMarketingCampaignContentInput - The input type for the generateMarketingCampaignContent function.
 * - GenerateMarketingCampaignContentOutput - The return type for the generateMarketingCampaignContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingCampaignContentInputSchema = z.object({
  customerSegment: z.string().describe('The target customer segment for the campaign.'),
  campaignType: z.enum(['email', 'whatsapp', 'meta']).describe('The type of marketing campaign (email, WhatsApp, or Meta).'),
  productName: z.string().describe('The name of the Arogya Bio product being promoted.'),
  campaignObjective: z.string().describe('The objective of the marketing campaign (e.g., increase sales, promote awareness).'),
  keywords: z.string().describe('Relevant keywords to include in the content, separated by commas.'),
});
export type GenerateMarketingCampaignContentInput = z.infer<typeof GenerateMarketingCampaignContentInputSchema>;

const GenerateMarketingCampaignContentOutputSchema = z.object({
  content: z.string().describe('The generated marketing campaign content.'),
});
export type GenerateMarketingCampaignContentOutput = z.infer<typeof GenerateMarketingCampaignContentOutputSchema>;

export async function generateMarketingCampaignContent(
  input: GenerateMarketingCampaignContentInput
): Promise<GenerateMarketingCampaignContentOutput> {
  return generateMarketingCampaignContentFlow(input);
}

const generateMarketingCampaignContentPrompt = ai.definePrompt({
  name: 'generateMarketingCampaignContentPrompt',
  input: {schema: GenerateMarketingCampaignContentInputSchema},
  output: {schema: GenerateMarketingCampaignContentOutputSchema},
  prompt: `You are a marketing expert for Arogya Bio, an Ayurvedic wellness supplement company.

  Your task is to generate engaging content for a marketing campaign based on the provided information.
  The content should be tailored to the specified customer segment and campaign type.

  Customer Segment: {{{customerSegment}}}
  Campaign Type: {{{campaignType}}}
  Product Name: {{{productName}}}
  Campaign Objective: {{{campaignObjective}}}
  Keywords: {{{keywords}}}

  Please generate compelling marketing content that aligns with Arogya Bio's brand and Ayurvedic principles.`,
});

const generateMarketingCampaignContentFlow = ai.defineFlow(
  {
    name: 'generateMarketingCampaignContentFlow',
    inputSchema: GenerateMarketingCampaignContentInputSchema,
    outputSchema: GenerateMarketingCampaignContentOutputSchema,
  },
  async input => {
    const {output} = await generateMarketingCampaignContentPrompt(input);
    return output!;
  }
);
