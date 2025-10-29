'use server';

/**
 * @fileOverview An AI-powered tool that analyzes user requests and suggests the most suitable nurses.
 *
 * - aiNurseMatching - A function that handles the nurse matching process.
 * - AiNurseMatchingInput - The input type for the aiNurseMatching function.
 * - AiNurseMatchingOutput - The return type for the aiNurseMatching function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiNurseMatchingInputSchema = z.object({
  serviceDetails: z.string().describe('Details of the requested service, including the type of care needed, patient condition, and any specific requirements.'),
  patientDetails: z.string().describe('Details about the patient, including age, medical history, and any relevant information.'),
  nurseSpecializations: z.array(z.string()).describe('A list of nurse specializations to filter by (e.g., geriatrics, pediatrics, emergency care).'),
});
export type AiNurseMatchingInput = z.infer<typeof AiNurseMatchingInputSchema>;

const AiNurseMatchingOutputSchema = z.object({
  suggestedNurses: z.array(
    z.object({
      nurseId: z.string().describe('The unique identifier of the nurse.'),
      name: z.string().describe('The name of the nurse.'),
      specialization: z.string().describe('The nurse specialization.'),
      matchReason: z.string().describe('The reason why this nurse is a good match for the request.'),
    })
  ).describe('A list of suggested nurses based on the service request details.'),
});
export type AiNurseMatchingOutput = z.infer<typeof AiNurseMatchingOutputSchema>;

export async function aiNurseMatching(input: AiNurseMatchingInput): Promise<AiNurseMatchingOutput> {
  return aiNurseMatchingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiNurseMatchingPrompt',
  input: {schema: AiNurseMatchingInputSchema},
  output: {schema: AiNurseMatchingOutputSchema},
  prompt: `You are an AI assistant designed to match patients with the most suitable nurses based on their needs.

Analyze the service request details and patient information provided, and suggest a list of nurses who are best qualified to fulfill the request.

Consider the nurse specializations to filter, patient details, and service requirements to provide the best possible matches.

Service Details: {{{serviceDetails}}}
Patient Details: {{{patientDetails}}}
Nurse Specializations: {{#each nurseSpecializations}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Based on this information, provide a list of suggested nurses, including their ID, name, specialization, and a brief explanation of why they are a good match.  The output MUST be valid JSON conforming to the AiNurseMatchingOutputSchema.

Ensure the output is valid JSON.`, 
});

const aiNurseMatchingFlow = ai.defineFlow(
  {
    name: 'aiNurseMatchingFlow',
    inputSchema: AiNurseMatchingInputSchema,
    outputSchema: AiNurseMatchingOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
