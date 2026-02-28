'use server';
/**
 * @fileOverview A Genkit flow for generating realistic-looking job listings using AI.
 *
 * - generateRealisticJobListing - A function that handles the generation of job listings.
 * - GenerateRealisticJobListingInput - The input type for the generateRealisticJobListing function.
 * - GenerateRealisticJobListingOutput - The return type for the generateRealisticJobListing function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateRealisticJobListingInputSchema = z.object({
  count: z
    .number()
    .int()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of job listings to generate (between 1 and 10).'),
});
export type GenerateRealisticJobListingInput = z.infer<
  typeof GenerateRealisticJobListingInputSchema
>;

const JobListingSchema = z.object({
  title: z.string().describe('The title of the job listing.'),
  location: z.string().describe('The location of the job listing.'),
  link: z.string().url().describe('A URL to the job listing.'),
});

const GenerateRealisticJobListingOutputSchema = z
  .array(JobListingSchema)
  .describe('An array of generated job listings.');
export type GenerateRealisticJobListingOutput = z.infer<
  typeof GenerateRealisticJobListingOutputSchema
>;

export async function generateRealisticJobListing(
  input: GenerateRealisticJobListingInput
): Promise<GenerateRealisticJobListingOutput> {
  return generateRealisticJobListingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRealisticJobListingPrompt',
  input: { schema: GenerateRealisticJobListingInputSchema },
  output: { schema: GenerateRealisticJobListingOutputSchema },
  prompt: `Generate exactly {{{count}}} realistic-looking, but fictional, job listings that are plausible for various technology roles.
Each job listing should include a 'title', 'location', and a plausible 'link'. The links should be fictional but look like real job portal URLs.

Ensure the output is a JSON array of objects, where each object matches the following structure:

[
  {
    "title": "Software Engineer",
    "location": "San Francisco, CA",
    "link": "https://techjobs.example.com/software-engineer-sf"
  },
  {
    "title": "Product Manager",
    "location": "New York, NY",
    "link": "https://jobs.anothercompany.io/product-manager-nyc"
  }
]
`,
});

const generateRealisticJobListingFlow = ai.defineFlow(
  {
    name: 'generateRealisticJobListingFlow',
    inputSchema: GenerateRealisticJobListingInputSchema,
    outputSchema: GenerateRealisticJobListingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
